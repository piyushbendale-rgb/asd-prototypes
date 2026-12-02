export type Region = 'US' | 'Canada' | 'Europe' | 'Australia' | 'All';

export type Location = {
    id: number,
    name: string,
    country: string
};
export type LocationObj = {
    [_region in Region]: Array<Location>
}
export const locations: LocationObj = {
    'US': [
        {
            'id': 0,
            'name': 'Select All',
            'country': 'Select All'
        },
        {
            'id': 1,
            'name': 'Alabama',
            'country': 'US'
        },
        {
            'id': 2,
            'name': 'Alaska',
            'country': 'US'
        },
        {
            'id': 3,
            'name': 'Arizona',
            'country': 'US'
        },
        {
            'id': 4,
            'name': 'Arkansas',
            'country': 'US'
        },
        {
            'id': 5,
            'name': 'California',
            'country': 'US'
        },
        {
            'id': 6,
            'name': 'Colorado',
            'country': 'US'
        },
        {
            'id': 7,
            'name': 'Connecticut',
            'country': 'US'
        },
        {
            'id': 8,
            'name': 'Delaware',
            'country': 'US'
        },
        {
            'id': 9,
            'name': 'Florida',
            'country': 'US'
        },
        {
            'id': 10,
            'name': 'Georgia',
            'country': 'US'
        },
        {
            'id': 11,
            'name': 'Hawaii',
            'country': 'US'
        },
        {
            'id': 12,
            'name': 'Idaho',
            'country': 'US'
        },
        {
            'id': 13,
            'name': 'Illinois',
            'country': 'US'
        },
        {
            'id': 14,
            'name': 'Indiana',
            'country': 'US'
        },
        {
            'id': 15,
            'name': 'Iowa',
            'country': 'US'
        },
        {
            'id': 16,
            'name': 'Kansas',
            'country': 'US'
        },
        {
            'id': 17,
            'name': 'Kentucky',
            'country': 'US'
        },
        {
            'id': 18,
            'name': 'Louisiana',
            'country': 'US'
        },
        {
            'id': 19,
            'name': 'Maine',
            'country': 'US'
        },
        {
            'id': 20,
            'name': 'Maryland',
            'country': 'US'
        },
        {
            'id': 21,
            'name': 'Massachusetts',
            'country': 'US'
        },
        {
            'id': 22,
            'name': 'Michigan',
            'country': 'US'
        },
        {
            'id': 23,
            'name': 'Minnesota',
            'country': 'US'
        },
        {
            'id': 24,
            'name': 'Mississippi',
            'country': 'US'
        },
        {
            'id': 25,
            'name': 'Missouri',
            'country': 'US'
        },
        {
            'id': 26,
            'name': 'Montana',
            'country': 'US'
        },
        {
            'id': 27,
            'name': 'Nebraska',
            'country': 'US'
        },
        {
            'id': 28,
            'name': 'Nevada',
            'country': 'US'
        },
        {
            'id': 29,
            'name': 'New Hampshire',
            'country': 'US'
        },
        {
            'id': 30,
            'name': 'New Jersey',
            'country': 'US'
        },
        {
            'id': 31,
            'name': 'New Mexico',
            'country': 'US'
        },
        {
            'id': 32,
            'name': 'New York',
            'country': 'US'
        },
        {
            'id': 33,
            'name': 'North Carolina',
            'country': 'US'
        },
        {
            'id': 34,
            'name': 'North Dakota',
            'country': 'US'
        },
        {
            'id': 35,
            'name': 'Ohio',
            'country': 'US'
        },
        {
            'id': 36,
            'name': 'Oklahoma',
            'country': 'US'
        },
        {
            'id': 37,
            'name': 'Oregon',
            'country': 'US'
        },
        {
            'id': 38,
            'name': 'Pennsylvania',
            'country': 'US'
        },
        {
            'id': 39,
            'name': 'Rhode Island',
            'country': 'US'
        },
        {
            'id': 40,
            'name': 'South Carolina',
            'country': 'US'
        },
        {
            'id': 41,
            'name': 'South Dakota',
            'country': 'US'
        },
        {
            'id': 42,
            'name': 'Tennessee',
            'country': 'US'
        },
        {
            'id': 43,
            'name': 'Texas',
            'country': 'US'
        },
        {
            'id': 44,
            'name': 'Utah',
            'country': 'US'
        },
        {
            'id': 45,
            'name': 'Vermont',
            'country': 'US'
        },
        {
            'id': 46,
            'name': 'Virginia',
            'country': 'US'
        },
        {
            'id': 47,
            'name': 'Washington',
            'country': 'US'
        },
        {
            'id': 48,
            'name': 'West Virginia',
            'country': 'US'
        },
        {
            'id': 49,
            'name': 'Wisconsin',
            'country': 'US'
        },
        {
            'id': 50,
            'name': 'Wyoming',
            'country': 'US'
        }
    ],
    'Canada': [
        {
            'id': 0,
            'name': 'Select All',
            'country': 'Select All'
        },
        {
            'id': 51,
            'name': 'Alberta',
            'country': 'CA'
        },
        {
            'id': 52,
            'name': 'British Columbia',
            'country': 'CA'
        },
        {
            'id': 53,
            'name': 'Manitoba',
            'country': 'CA'
        },
        {
            'id': 54,
            'name': 'New Brunswick',
            'country': 'CA'
        },
        {
            'id': 55,
            'name': 'Newfoundland',
            'country': 'CA'
        },
        {
            'id': 56,
            'name': 'Nova Scotia',
            'country': 'CA'
        },
        {
            'id': 57,
            'name': 'Ontario',
            'country': 'CA'
        },
        {
            'id': 58,
            'name': 'Prince Edward Island',
            'country': 'CA'
        },
        {
            'id': 59,
            'name': 'Quebec',
            'country': 'CA'
        },
        {
            'id': 60,
            'name': 'Saskatchewan',
            'country': 'CA'
        }
    ],
    'Australia': [
        {
            'id': 0,
            'name': 'Select All',
            'country': 'Select All'
        },
        {
            'id': 304,
            'name': 'New South Wales',
            'country': 'AU'
        },
        {
            'id': 305,
            'name': 'Victoria',
            'country': 'AU'
        },
        {
            'id': 306,
            'name': 'Queensland',
            'country': 'AU'
        },
        {
            'id': 307,
            'name': 'Western Australia',
            'country': 'AU'
        },
        {
            'id': 308,
            'name': 'South Australia',
            'country': 'AU'
        },
        {
            'id': 309,
            'name': 'Tasmania',
            'country': 'AU'
        },
        {
            'id': 310,
            'name': 'Australian Capital Territory',
            'country': 'AU'
        },
        {
            'id': 311,
            'name': 'Northern Territory',
            'country': 'AU'
        }
    ],
    'Europe': [
        {
            'id': 0,
            'name': 'Select All',
            'country': 'Select All'
        },
        {
            'id': 63,
            'name': 'United Kingdom',
            'country': 'United Kingdom'
        },
        {
            'id': 65,
            'name': 'Aland Islands',
            'country': 'Aland Islands'
        },
        {
            'id': 66,
            'name': 'Albania',
            'country': 'Albania'
        },
        {
            'id': 69,
            'name': 'Andorra',
            'country': 'Andorra'
        },
        {
            'id': 79,
            'name': 'Austria',
            'country': 'Austria'
        },
        {
            'id': 85,
            'name': 'Belarus',
            'country': 'Belarus'
        },
        {
            'id': 86,
            'name': 'Belgium',
            'country': 'Belgium'
        },
        {
            'id': 92,
            'name': 'Bosnia and Herzegovina',
            'country': 'Bosnia and Herzegovina'
        },
        {
            'id': 98,
            'name': 'Bulgaria',
            'country': 'Bulgaria'
        },
        {
            'id': 114,
            'name': 'Croatia',
            'country': 'Croatia'
        },
        {
            'id': 116,
            'name': 'Cyprus',
            'country': 'Cyprus'
        },
        {
            'id': 117,
            'name': 'Czech Republic',
            'country': 'Czech Republic'
        },
        {
            'id': 118,
            'name': 'Denmark',
            'country': 'Denmark'
        },
        {
            'id': 127,
            'name': 'Estonia',
            'country': 'Estonia'
        },
        {
            'id': 131,
            'name': 'Faroe Islands',
            'country': 'Faroe Islands'
        },
        {
            'id': 133,
            'name': 'Finland',
            'country': 'Finland'
        },
        {
            'id': 134,
            'name': 'France',
            'country': 'France'
        },
        {
            'id': 135,
            'name': 'France, Metropolitan',
            'country': 'France, Metropolitan'
        },
        {
            'id': 140,
            'name': 'Georgia',
            'country': 'Georgia'
        },
        {
            'id': 141,
            'name': 'Germany',
            'country': 'Germany'
        },
        {
            'id': 143,
            'name': 'Gibraltar',
            'country': 'Gibraltar'
        },
        {
            'id': 144,
            'name': 'Greece',
            'country': 'Greece'
        },
        {
            'id': 146,
            'name': 'Grenada',
            'country': 'Grenada'
        },
        {
            'id': 150,
            'name': 'Guernsey',
            'country': 'Guernsey'
        },
        {
            'id': 157,
            'name': 'Hungary',
            'country': 'Hungary'
        },
        {
            'id': 158,
            'name': 'Iceland',
            'country': 'Iceland'
        },
        {
            'id': 163,
            'name': 'Ireland',
            'country': 'Ireland'
        },
        {
            'id': 164,
            'name': 'Isle of Man',
            'country': 'Isle of Man'
        },
        {
            'id': 166,
            'name': 'Italy',
            'country': 'Italy'
        },
        {
            'id': 169,
            'name': 'Jersey',
            'country': 'Jersey'
        },
        {
            'id': 179,
            'name': 'Latvia',
            'country': 'Latvia'
        },
        {
            'id': 184,
            'name': 'Liechtenstein',
            'country': 'Liechtenstein'
        },
        {
            'id': 185,
            'name': 'Lithuania',
            'country': 'Lithuania'
        },
        {
            'id': 186,
            'name': 'Luxembourg',
            'country': 'Luxembourg'
        },
        {
            'id': 188,
            'name': 'Macedonia',
            'country': 'Macedonia'
        },
        {
            'id': 194,
            'name': 'Malta',
            'country': 'Malta'
        },
        {
            'id': 202,
            'name': 'Moldova, Republic of',
            'country': 'Moldova, Republic of'
        },
        {
            'id': 203,
            'name': 'Monaco',
            'country': 'Monaco'
        },
        {
            'id': 205,
            'name': 'Montenegro',
            'country': 'Montenegro'
        },
        {
            'id': 213,
            'name': 'Netherlands',
            'country': 'Netherlands'
        },
        {
            'id': 223,
            'name': 'Norway',
            'country': 'Norway'
        },
        {
            'id': 235,
            'name': 'Poland',
            'country': 'Poland'
        },
        {
            'id': 236,
            'name': 'Portugal',
            'country': 'Portugal'
        },
        {
            'id': 240,
            'name': 'Romania',
            'country': 'Romania'
        },
        {
            'id': 251,
            'name': 'San Marino',
            'country': 'San Marino'
        },
        {
            'id': 256,
            'name': 'Serbia',
            'country': 'Serbia'
        },
        {
            'id': 260,
            'name': 'Slovakia',
            'country': 'Slovakia'
        },
        {
            'id': 261,
            'name': 'Slovenia',
            'country': 'Slovenia'
        },
        {
            'id': 265,
            'name': 'Spain',
            'country': 'Spain'
        },
        {
            'id': 269,
            'name': 'Svalbard and Jan Mayen',
            'country': 'Svalbard and Jan Mayen'
        },
        {
            'id': 270,
            'name': 'Swaziland',
            'country': 'Swaziland'
        },
        {
            'id': 271,
            'name': 'Sweden',
            'country': 'Sweden'
        },
        {
            'id': 272,
            'name': 'Switzerland',
            'country': 'Switzerland'
        },
        {
            'id': 289,
            'name': 'Ukraine',
            'country': 'Ukraine'
        },
        {
            'id': 294,
            'name': 'Vatican City',
            'country': 'Vatican City'
        }
    ],
    'All': [
        {
            'id': 0,
            'name': 'Select All',
            'country': 'Select All'
        },
        {
            'id': 61,
            'name': 'United States',
            'country': 'US'
        },
        {
            'id': 62,
            'name': 'Canada',
            'country': 'CA'
        },
        {
            'id': 78,
            'name': 'Australia',
            'country': 'AU'
        },
        {
            'id': 63,
            'name': 'United Kingdom',
            'country': 'United Kingdom'
        },
        {
            'id': 64,
            'name': 'Afghanistan',
            'country': 'Afghanistan'
        },
        {
            'id': 65,
            'name': 'Aland Islands',
            'country': 'Aland Islands'
        },
        {
            'id': 66,
            'name': 'Albania',
            'country': 'Albania'
        },
        {
            'id': 67,
            'name': 'Algeria',
            'country': 'Algeria'
        },
        {
            'id': 68,
            'name': 'American Samoa',
            'country': 'American Samoa'
        },
        {
            'id': 69,
            'name': 'Andorra',
            'country': 'Andorra'
        },
        {
            'id': 70,
            'name': 'Angola',
            'country': 'Angola'
        },
        {
            'id': 71,
            'name': 'Anguilla',
            'country': 'Anguilla'
        },
        {
            'id': 72,
            'name': 'Antarctica',
            'country': 'Antarctica'
        },
        {
            'id': 73,
            'name': 'Antigua and Barbuda',
            'country': 'Antigua and Barbuda'
        },
        {
            'id': 74,
            'name': 'Argentina',
            'country': 'Argentina'
        },
        {
            'id': 75,
            'name': 'Armenia',
            'country': 'Armenia'
        },
        {
            'id': 76,
            'name': 'Aruba',
            'country': 'Aruba'
        },
        {
            'id': 77,
            'name': 'Asia/Pacific Region',
            'country': 'Asia/Pacific Region'
        },
        {
            'id': 79,
            'name': 'Austria',
            'country': 'Austria'
        },
        {
            'id': 80,
            'name': 'Azerbaijan',
            'country': 'Azerbaijan'
        },
        {
            'id': 81,
            'name': 'Bahamas',
            'country': 'Bahamas'
        },
        {
            'id': 82,
            'name': 'Bahrain',
            'country': 'Bahrain'
        },
        {
            'id': 83,
            'name': 'Bangladesh',
            'country': 'Bangladesh'
        },
        {
            'id': 84,
            'name': 'Barbados',
            'country': 'Barbados'
        },
        {
            'id': 85,
            'name': 'Belarus',
            'country': 'Belarus'
        },
        {
            'id': 86,
            'name': 'Belgium',
            'country': 'Belgium'
        },
        {
            'id': 87,
            'name': 'Belize',
            'country': 'Belize'
        },
        {
            'id': 88,
            'name': 'Benin',
            'country': 'Benin'
        },
        {
            'id': 89,
            'name': 'Bermuda',
            'country': 'Bermuda'
        },
        {
            'id': 90,
            'name': 'Bhutan',
            'country': 'Bhutan'
        },
        {
            'id': 91,
            'name': 'Bolivia',
            'country': 'Bolivia'
        },
        {
            'id': 92,
            'name': 'Bosnia and Herzegovina',
            'country': 'Bosnia and Herzegovina'
        },
        {
            'id': 93,
            'name': 'Botswana',
            'country': 'Botswana'
        },
        {
            'id': 94,
            'name': 'Bouvet Island',
            'country': 'Bouvet Island'
        },
        {
            'id': 95,
            'name': 'Brazil',
            'country': 'Brazil'
        },
        {
            'id': 96,
            'name': 'British Indian Ocean Territory',
            'country': 'British Indian Ocean Territory'
        },
        {
            'id': 97,
            'name': 'Brunei Darussalam',
            'country': 'Brunei Darussalam'
        },
        {
            'id': 98,
            'name': 'Bulgaria',
            'country': 'Bulgaria'
        },
        {
            'id': 99,
            'name': 'Burkina Faso',
            'country': 'Burkina Faso'
        },
        {
            'id': 100,
            'name': 'Burundi',
            'country': 'Burundi'
        },
        {
            'id': 101,
            'name': 'Cambodia',
            'country': 'Cambodia'
        },
        {
            'id': 102,
            'name': 'Cameroon',
            'country': 'Cameroon'
        },
        {
            'id': 103,
            'name': 'Cape Verde',
            'country': 'Cape Verde'
        },
        {
            'id': 104,
            'name': 'Cayman Islands',
            'country': 'Cayman Islands'
        },
        {
            'id': 105,
            'name': 'Central African Republic',
            'country': 'Central African Republic'
        },
        {
            'id': 106,
            'name': 'Chad',
            'country': 'Chad'
        },
        {
            'id': 107,
            'name': 'Chile',
            'country': 'Chile'
        },
        {
            'id': 108,
            'name': 'China',
            'country': 'China'
        },
        {
            'id': 109,
            'name': 'Colombia',
            'country': 'Colombia'
        },
        {
            'id': 110,
            'name': 'Congo',
            'country': 'Congo'
        },
        {
            'id': 111,
            'name': 'Cook Islands',
            'country': 'Cook Islands'
        },
        {
            'id': 112,
            'name': 'Costa Rica',
            'country': 'Costa Rica'
        },
        {
            'id': 113,
            'name': 'Cote D\'Ivoire',
            'country': 'Cote D\'Ivoire'
        },
        {
            'id': 114,
            'name': 'Croatia',
            'country': 'Croatia'
        },
        {
            'id': 115,
            'name': 'Cuba',
            'country': 'Cuba'
        },
        {
            'id': 116,
            'name': 'Cyprus',
            'country': 'Cyprus'
        },
        {
            'id': 117,
            'name': 'Czech Republic',
            'country': 'Czech Republic'
        },
        {
            'id': 118,
            'name': 'Denmark',
            'country': 'Denmark'
        },
        {
            'id': 119,
            'name': 'Djibouti',
            'country': 'Djibouti'
        },
        {
            'id': 120,
            'name': 'Dominica',
            'country': 'Dominica'
        },
        {
            'id': 121,
            'name': 'Dominican Republic',
            'country': 'Dominican Republic'
        },
        {
            'id': 122,
            'name': 'Ecuador',
            'country': 'Ecuador'
        },
        {
            'id': 123,
            'name': 'Egypt',
            'country': 'Egypt'
        },
        {
            'id': 124,
            'name': 'El Salvador',
            'country': 'El Salvador'
        },
        {
            'id': 125,
            'name': 'Equatorial Guinea',
            'country': 'Equatorial Guinea'
        },
        {
            'id': 126,
            'name': 'Eritrea',
            'country': 'Eritrea'
        },
        {
            'id': 127,
            'name': 'Estonia',
            'country': 'Estonia'
        },
        {
            'id': 128,
            'name': 'Ethiopia',
            'country': 'Ethiopia'
        },
        {
            'id': 129,
            'name': 'Europe',
            'country': 'Europe'
        },
        {
            'id': 130,
            'name': 'Falkland Islands',
            'country': 'Falkland Islands'
        },
        {
            'id': 131,
            'name': 'Faroe Islands',
            'country': 'Faroe Islands'
        },
        {
            'id': 132,
            'name': 'Fiji',
            'country': 'Fiji'
        },
        {
            'id': 133,
            'name': 'Finland',
            'country': 'Finland'
        },
        {
            'id': 134,
            'name': 'France',
            'country': 'France'
        },
        {
            'id': 135,
            'name': 'France, Metropolitan',
            'country': 'France, Metropolitan'
        },
        {
            'id': 136,
            'name': 'French Guiana',
            'country': 'French Guiana'
        },
        {
            'id': 137,
            'name': 'French Polynesia',
            'country': 'French Polynesia'
        },
        {
            'id': 138,
            'name': 'Gabon',
            'country': 'Gabon'
        },
        {
            'id': 139,
            'name': 'Gambia',
            'country': 'Gambia'
        },
        {
            'id': 140,
            'name': 'Georgia',
            'country': 'Georgia'
        },
        {
            'id': 141,
            'name': 'Germany',
            'country': 'Germany'
        },
        {
            'id': 142,
            'name': 'Ghana',
            'country': 'Ghana'
        },
        {
            'id': 143,
            'name': 'Gibraltar',
            'country': 'Gibraltar'
        },
        {
            'id': 144,
            'name': 'Greece',
            'country': 'Greece'
        },
        {
            'id': 145,
            'name': 'Greenland',
            'country': 'Greenland'
        },
        {
            'id': 146,
            'name': 'Grenada',
            'country': 'Grenada'
        },
        {
            'id': 147,
            'name': 'Guadeloupe',
            'country': 'Guadeloupe'
        },
        {
            'id': 148,
            'name': 'Guam',
            'country': 'Guam'
        },
        {
            'id': 149,
            'name': 'Guatemala',
            'country': 'Guatemala'
        },
        {
            'id': 150,
            'name': 'Guernsey',
            'country': 'Guernsey'
        },
        {
            'id': 151,
            'name': 'Guinea',
            'country': 'Guinea'
        },
        {
            'id': 152,
            'name': 'Guinea-Bissau',
            'country': 'Guinea-Bissau'
        },
        {
            'id': 153,
            'name': 'Guyana',
            'country': 'Guyana'
        },
        {
            'id': 154,
            'name': 'Haiti',
            'country': 'Haiti'
        },
        {
            'id': 155,
            'name': 'Honduras',
            'country': 'Honduras'
        },
        {
            'id': 156,
            'name': 'Hong Kong',
            'country': 'Hong Kong'
        },
        {
            'id': 157,
            'name': 'Hungary',
            'country': 'Hungary'
        },
        {
            'id': 158,
            'name': 'Iceland',
            'country': 'Iceland'
        },
        {
            'id': 159,
            'name': 'India',
            'country': 'India'
        },
        {
            'id': 160,
            'name': 'Indonesia',
            'country': 'Indonesia'
        },
        {
            'id': 161,
            'name': 'Iran',
            'country': 'Iran'
        },
        {
            'id': 162,
            'name': 'Iraq',
            'country': 'Iraq'
        },
        {
            'id': 163,
            'name': 'Ireland',
            'country': 'Ireland'
        },
        {
            'id': 164,
            'name': 'Isle of Man',
            'country': 'Isle of Man'
        },
        {
            'id': 165,
            'name': 'Israel',
            'country': 'Israel'
        },
        {
            'id': 166,
            'name': 'Italy',
            'country': 'Italy'
        },
        {
            'id': 167,
            'name': 'Jamaica',
            'country': 'Jamaica'
        },
        {
            'id': 168,
            'name': 'Japan',
            'country': 'Japan'
        },
        {
            'id': 169,
            'name': 'Jersey',
            'country': 'Jersey'
        },
        {
            'id': 170,
            'name': 'Jordan',
            'country': 'Jordan'
        },
        {
            'id': 171,
            'name': 'Kazakhstan',
            'country': 'Kazakhstan'
        },
        {
            'id': 172,
            'name': 'Kenya',
            'country': 'Kenya'
        },
        {
            'id': 173,
            'name': 'Kiribati',
            'country': 'Kiribati'
        },
        {
            'id': 174,
            'name': 'Korea, Democratic People\'s Republic of',
            'country': 'Korea, Democratic People\'s Republic of'
        },
        {
            'id': 175,
            'name': 'Korea, Republic of',
            'country': 'Korea, Republic of'
        },
        {
            'id': 176,
            'name': 'Kuwait',
            'country': 'Kuwait'
        },
        {
            'id': 177,
            'name': 'Kyrgyzstan',
            'country': 'Kyrgyzstan'
        },
        {
            'id': 178,
            'name': 'Lao People\'s Democratic Republic',
            'country': 'Lao People\'s Democratic Republic'
        },
        {
            'id': 179,
            'name': 'Latvia',
            'country': 'Latvia'
        },
        {
            'id': 180,
            'name': 'Lebanon',
            'country': 'Lebanon'
        },
        {
            'id': 181,
            'name': 'Lesotho',
            'country': 'Lesotho'
        },
        {
            'id': 182,
            'name': 'Liberia',
            'country': 'Liberia'
        },
        {
            'id': 183,
            'name': 'Libyan Arab Jamahiriya',
            'country': 'Libyan Arab Jamahiriya'
        },
        {
            'id': 184,
            'name': 'Liechtenstein',
            'country': 'Liechtenstein'
        },
        {
            'id': 185,
            'name': 'Lithuania',
            'country': 'Lithuania'
        },
        {
            'id': 186,
            'name': 'Luxembourg',
            'country': 'Luxembourg'
        },
        {
            'id': 187,
            'name': 'Macau',
            'country': 'Macau'
        },
        {
            'id': 188,
            'name': 'Macedonia',
            'country': 'Macedonia'
        },
        {
            'id': 189,
            'name': 'Madagascar',
            'country': 'Madagascar'
        },
        {
            'id': 190,
            'name': 'Malawi',
            'country': 'Malawi'
        },
        {
            'id': 191,
            'name': 'Malaysia',
            'country': 'Malaysia'
        },
        {
            'id': 192,
            'name': 'Maldives',
            'country': 'Maldives'
        },
        {
            'id': 193,
            'name': 'Mali',
            'country': 'Mali'
        },
        {
            'id': 194,
            'name': 'Malta',
            'country': 'Malta'
        },
        {
            'id': 195,
            'name': 'Marshall Islands',
            'country': 'Marshall Islands'
        },
        {
            'id': 196,
            'name': 'Martinique',
            'country': 'Martinique'
        },
        {
            'id': 197,
            'name': 'Mauritania',
            'country': 'Mauritania'
        },
        {
            'id': 198,
            'name': 'Mauritius',
            'country': 'Mauritius'
        },
        {
            'id': 199,
            'name': 'Mayotte',
            'country': 'Mayotte'
        },
        {
            'id': 200,
            'name': 'Mexico',
            'country': 'Mexico'
        },
        {
            'id': 201,
            'name': 'Micronesia',
            'country': 'Micronesia'
        },
        {
            'id': 202,
            'name': 'Moldova, Republic of',
            'country': 'Moldova, Republic of'
        },
        {
            'id': 203,
            'name': 'Monaco',
            'country': 'Monaco'
        },
        {
            'id': 204,
            'name': 'Mongolia',
            'country': 'Mongolia'
        },
        {
            'id': 205,
            'name': 'Montenegro',
            'country': 'Montenegro'
        },
        {
            'id': 206,
            'name': 'Montserrat',
            'country': 'Montserrat'
        },
        {
            'id': 207,
            'name': 'Morocco',
            'country': 'Morocco'
        },
        {
            'id': 208,
            'name': 'Mozambique',
            'country': 'Mozambique'
        },
        {
            'id': 209,
            'name': 'Myanmar',
            'country': 'Myanmar'
        },
        {
            'id': 210,
            'name': 'Namibia',
            'country': 'Namibia'
        },
        {
            'id': 211,
            'name': 'Nauru',
            'country': 'Nauru'
        },
        {
            'id': 212,
            'name': 'Nepal',
            'country': 'Nepal'
        },
        {
            'id': 213,
            'name': 'Netherlands',
            'country': 'Netherlands'
        },
        {
            'id': 214,
            'name': 'Netherlands Antilles',
            'country': 'Netherlands Antilles'
        },
        {
            'id': 215,
            'name': 'New Caledonia',
            'country': 'New Caledonia'
        },
        {
            'id': 216,
            'name': 'New Zealand',
            'country': 'New Zealand'
        },
        {
            'id': 217,
            'name': 'Nicaragua',
            'country': 'Nicaragua'
        },
        {
            'id': 218,
            'name': 'Niger',
            'country': 'Niger'
        },
        {
            'id': 219,
            'name': 'Nigeria',
            'country': 'Nigeria'
        },
        {
            'id': 220,
            'name': 'Niue',
            'country': 'Niue'
        },
        {
            'id': 221,
            'name': 'Norfolk Island',
            'country': 'Norfolk Island'
        },
        {
            'id': 222,
            'name': 'Northern Mariana Islands',
            'country': 'Northern Mariana Islands'
        },
        {
            'id': 223,
            'name': 'Norway',
            'country': 'Norway'
        },
        {
            'id': 224,
            'name': 'Oman',
            'country': 'Oman'
        },
        {
            'id': 225,
            'name': 'Other',
            'country': 'Other'
        },
        {
            'id': 226,
            'name': 'Pakistan',
            'country': 'Pakistan'
        },
        {
            'id': 227,
            'name': 'Palau',
            'country': 'Palau'
        },
        {
            'id': 228,
            'name': 'Palestinian Territory',
            'country': 'Palestinian Territory'
        },
        {
            'id': 229,
            'name': 'Panama',
            'country': 'Panama'
        },
        {
            'id': 230,
            'name': 'Papua New Guinea',
            'country': 'Papua New Guinea'
        },
        {
            'id': 231,
            'name': 'Paraguay',
            'country': 'Paraguay'
        },
        {
            'id': 232,
            'name': 'Peru',
            'country': 'Peru'
        },
        {
            'id': 233,
            'name': 'Philippines',
            'country': 'Philippines'
        },
        {
            'id': 234,
            'name': 'Pitcairn Islands',
            'country': 'Pitcairn Islands'
        },
        {
            'id': 235,
            'name': 'Poland',
            'country': 'Poland'
        },
        {
            'id': 236,
            'name': 'Portugal',
            'country': 'Portugal'
        },
        {
            'id': 237,
            'name': 'Puerto Rico',
            'country': 'Puerto Rico'
        },
        {
            'id': 238,
            'name': 'Qatar',
            'country': 'Qatar'
        },
        {
            'id': 239,
            'name': 'Reunion',
            'country': 'Reunion'
        },
        {
            'id': 240,
            'name': 'Romania',
            'country': 'Romania'
        },
        {
            'id': 241,
            'name': 'Russian Federation',
            'country': 'Russian Federation'
        },
        {
            'id': 242,
            'name': 'Rwanda',
            'country': 'Rwanda'
        },
        {
            'id': 243,
            'name': 'Saint Barthelemy',
            'country': 'Saint Barthelemy'
        },
        {
            'id': 244,
            'name': 'Saint Helena',
            'country': 'Saint Helena'
        },
        {
            'id': 245,
            'name': 'Saint Kitts and Nevis',
            'country': 'Saint Kitts and Nevis'
        },
        {
            'id': 246,
            'name': 'Saint Lucia',
            'country': 'Saint Lucia'
        },
        {
            'id': 247,
            'name': 'Saint Martin',
            'country': 'Saint Martin'
        },
        {
            'id': 248,
            'name': 'Saint Pierre and Miquelon',
            'country': 'Saint Pierre and Miquelon'
        },
        {
            'id': 249,
            'name': 'Saint Vincent and the Grenadines',
            'country': 'Saint Vincent and the Grenadines'
        },
        {
            'id': 250,
            'name': 'Samoa',
            'country': 'Samoa'
        },
        {
            'id': 251,
            'name': 'San Marino',
            'country': 'San Marino'
        },
        {
            'id': 252,
            'name': 'Sao Tome and Principe',
            'country': 'Sao Tome and Principe'
        },
        {
            'id': 253,
            'name': 'Satellite Provider',
            'country': 'Satellite Provider'
        },
        {
            'id': 254,
            'name': 'Saudi Arabia',
            'country': 'Saudi Arabia'
        },
        {
            'id': 255,
            'name': 'Senegal',
            'country': 'Senegal'
        },
        {
            'id': 256,
            'name': 'Serbia',
            'country': 'Serbia'
        },
        {
            'id': 257,
            'name': 'Seychelles',
            'country': 'Seychelles'
        },
        {
            'id': 258,
            'name': 'Sierra Leone',
            'country': 'Sierra Leone'
        },
        {
            'id': 259,
            'name': 'Singapore',
            'country': 'Singapore'
        },
        {
            'id': 260,
            'name': 'Slovakia',
            'country': 'Slovakia'
        },
        {
            'id': 261,
            'name': 'Slovenia',
            'country': 'Slovenia'
        },
        {
            'id': 262,
            'name': 'Solomon Islands',
            'country': 'Solomon Islands'
        },
        {
            'id': 263,
            'name': 'Somalia',
            'country': 'Somalia'
        },
        {
            'id': 264,
            'name': 'South Africa',
            'country': 'South Africa'
        },
        {
            'id': 265,
            'name': 'Spain',
            'country': 'Spain'
        },
        {
            'id': 266,
            'name': 'Sri Lanka',
            'country': 'Sri Lanka'
        },
        {
            'id': 267,
            'name': 'Sudan',
            'country': 'Sudan'
        },
        {
            'id': 268,
            'name': 'Suriname',
            'country': 'Suriname'
        },
        {
            'id': 269,
            'name': 'Svalbard and Jan Mayen',
            'country': 'Svalbard and Jan Mayen'
        },
        {
            'id': 270,
            'name': 'Swaziland',
            'country': 'Swaziland'
        },
        {
            'id': 271,
            'name': 'Sweden',
            'country': 'Sweden'
        },
        {
            'id': 272,
            'name': 'Switzerland',
            'country': 'Switzerland'
        },
        {
            'id': 273,
            'name': 'Syrian Arab Republic',
            'country': 'Syrian Arab Republic'
        },
        {
            'id': 274,
            'name': 'Taiwan',
            'country': 'Taiwan'
        },
        {
            'id': 275,
            'name': 'Tajikistan',
            'country': 'Tajikistan'
        },
        {
            'id': 276,
            'name': 'Tanzania',
            'country': 'Tanzania'
        },
        {
            'id': 277,
            'name': 'Thailand',
            'country': 'Thailand'
        },
        {
            'id': 278,
            'name': 'Timor-Leste',
            'country': 'Timor-Leste'
        },
        {
            'id': 279,
            'name': 'Togo',
            'country': 'Togo'
        },
        {
            'id': 280,
            'name': 'Tokelau',
            'country': 'Tokelau'
        },
        {
            'id': 281,
            'name': 'Tonga',
            'country': 'Tonga'
        },
        {
            'id': 282,
            'name': 'Trinidad and Tobago',
            'country': 'Trinidad and Tobago'
        },
        {
            'id': 283,
            'name': 'Tunisia',
            'country': 'Tunisia'
        },
        {
            'id': 284,
            'name': 'Turkey',
            'country': 'Turkey'
        },
        {
            'id': 285,
            'name': 'Turkmenistan',
            'country': 'Turkmenistan'
        },
        {
            'id': 286,
            'name': 'Turks and Caicos Islands',
            'country': 'Turks and Caicos Islands'
        },
        {
            'id': 287,
            'name': 'Tuvalu',
            'country': 'Tuvalu'
        },
        {
            'id': 288,
            'name': 'Uganda',
            'country': 'Uganda'
        },
        {
            'id': 289,
            'name': 'Ukraine',
            'country': 'Ukraine'
        },
        {
            'id': 290,
            'name': 'United Arab Emirates',
            'country': 'United Arab Emirates'
        },
        {
            'id': 291,
            'name': 'Uruguay',
            'country': 'Uruguay'
        },
        {
            'id': 292,
            'name': 'Uzbekistan',
            'country': 'Uzbekistan'
        },
        {
            'id': 293,
            'name': 'Vanuatu',
            'country': 'Vanuatu'
        },
        {
            'id': 294,
            'name': 'Vatican City',
            'country': 'Vatican City'
        },
        {
            'id': 295,
            'name': 'Venezuela',
            'country': 'Venezuela'
        },
        {
            'id': 296,
            'name': 'Vietnam',
            'country': 'Vietnam'
        },
        {
            'id': 297,
            'name': 'Virgin Islands, British',
            'country': 'Virgin Islands, British'
        },
        {
            'id': 298,
            'name': 'Virgin Islands, U.S.',
            'country': 'Virgin Islands, U.S.'
        },
        {
            'id': 299,
            'name': 'Wallis and Futuna',
            'country': 'Wallis and Futuna'
        },
        {
            'id': 300,
            'name': 'Western Sahara',
            'country': 'Western Sahara'
        },
        {
            'id': 301,
            'name': 'Yemen',
            'country': 'Yemen'
        },
        {
            'id': 302,
            'name': 'Zambia',
            'country': 'Zambia'
        },
        {
            'id': 303,
            'name': 'Zimbabwe',
            'country': 'Zimbabwe'
        }
    ]
};
