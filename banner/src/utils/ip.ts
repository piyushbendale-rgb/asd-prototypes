import { Address4, Address6 } from 'ip-address';

const IPV4_OCTET_HEX_WIDTH = 2;

// Every IPv4-mapped IPv6 address sits behind ::ffff:0:0/96, which is this once
// rendered in comparable form. At 24 characters it is longer than any IPv4
// comparable, so matching it also proves the address is IPv6.
const IPV4_MAPPED_HEX_PREFIX = '00000000000000000000ffff';

export type IpFamily = 4 | 6;
export type IpRange = { start: string, end: string, family: IpFamily };

type IpAddress = Address4 | Address6;

const parseAddress = (value: string): IpAddress | null => {
    try {
        return new Address4(value);
    } catch {
        // not IPv4, fall through and try IPv6.
    }

    try {
        return new Address6(value);
    } catch {
        return null;
    }
};

/**
 * Renders an address as a fixed width lowercase hex string so that two
 * addresses of the same family can be ordered with a plain string comparison.
 */
const toComparable = (address: IpAddress): string =>
    address instanceof Address4
        ? address.toArray().map(octet => octet.toString(16).padStart(IPV4_OCTET_HEX_WIDTH, '0')).join('')
        : address.canonicalForm().split(':').join('');

/**
 * Reduces an IPv4-mapped IPv6 address to plain IPv4 so ::ffff:10.0.0.1 and
 * 10.0.0.1 compare equal, matching core-api's netip Unmap.
 *
 * Mapping is judged from the address value rather than the library's is4(),
 * which answers from notation: ::ffff:1.2.3.4 reports true while the identical
 * ::ffff:c0a8:107 reports false. core-api's netip Is4In6 is value based too.
 */
const unmapToIpv4 = (address: IpAddress): IpAddress =>
    address instanceof Address6 && toComparable(address).startsWith(IPV4_MAPPED_HEX_PREFIX)
        ? address.to4()
        : address;

const familyOf = (address: IpAddress): IpFamily => address instanceof Address4 ? 4 : 6;

/**
 * Accepts a bare address only, rejecting CIDR notation.
 *
 * Defined through toIpRange so a value the form accepts is always one that can
 * be expanded into a range core-api would accept too.
 */
export const isValidIp = (value: string): boolean =>
    !value.includes('/') && toIpRange(value) !== null;

/** Accepts a bare address or either family in CIDR notation. */
export const isValidIpOrCidr = (value: string): boolean => toIpRange(value) !== null;

/** Family an entry belongs to once IPv4-mapped addresses are unmapped. */
export const ipFamilyOf = (value: string): IpFamily | null => toIpRange(value)?.family ?? null;

/**
 * Expands an entry into the address range it actually covers: a CIDR start
 * covers its whole network, a start and end pair covers that span, and a bare
 * start covers only itself.
 *
 * Returns null for any combination core-api would reject, so callers never work
 * with a range the server would refuse.
 */
export const toIpRange = (start: string, end?: string): IpRange | null => {
    const parsedStart = parseAddress(start);
    if (!parsedStart) return null;

    let first: IpAddress;
    let last: IpAddress;

    if (start.includes('/')) {
        // A CIDR prefix already describes both endpoints, so pairing one with an
        // end is contradictory - core-api rejects the same combination.
        if (end) return null;

        first = parsedStart.startAddress();
        last = parsedStart.endAddress();
    } else if (!end) {
        first = parsedStart;
        last = parsedStart;
    } else {
        // An end is always a single address; CIDR notation belongs on the start.
        if (end.includes('/')) return null;

        const parsedEnd = parseAddress(end);
        if (!parsedEnd) return null;

        first = parsedStart;
        last = parsedEnd;
    }

    first = unmapToIpv4(first);
    last = unmapToIpv4(last);

    // Mismatched families are rejected, which also covers a mapped prefix wide
    // enough to strip the ::ffff: marker off one endpoint but not the other -
    // core-api unmaps only after deriving, and rejects that same case.
    if (familyOf(first) !== familyOf(last)) return null;

    return { start: toComparable(first), end: toComparable(last), family: familyOf(first) };
};
