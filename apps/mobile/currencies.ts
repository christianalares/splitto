import z from 'zod'

export const CURRENCIES = [
  {
    code: 'AFN',
    emoji: '🇦🇫',
    country: 'Afghanistan',
  },
  {
    code: 'ALL',
    emoji: '🇦🇱',
    country: 'Albania',
  },
  {
    code: 'AOA',
    emoji: '🇦🇴',
    country: 'Angola',
  },
  {
    code: 'ARS',
    emoji: '🇦🇷',
    country: 'Argentina',
  },
  {
    code: 'AWG',
    emoji: '🇦🇼',
    country: 'Aruba',
  },
  {
    code: 'BBD',
    emoji: '🇧🇧',
    country: 'Barbados',
  },
  {
    code: 'BDT',
    emoji: '🇧🇩',
    country: 'Bangladesh',
  },
  {
    code: 'BHD',
    emoji: '🇧🇭',
    country: 'Bahrain',
  },
  {
    code: 'BMD',
    emoji: '🇧🇲',
    country: 'Bermuda',
  },
  {
    code: 'BOB',
    emoji: '🇧🇴',
    country: 'Bolivia, Plurinational State Of',
  },
  {
    code: 'BAM',
    emoji: '🇧🇦',
    country: 'Bosnia & Herzegovina',
  },
  {
    code: 'BTN',
    emoji: '🇧🇹',
    country: 'Bhutan',
  },
  {
    code: 'BYN',
    emoji: '🇧🇾',
    country: 'Belarus',
  },
  {
    code: 'CAD',
    emoji: '🇨🇦',
    country: 'Canada',
  },
  {
    code: 'CLF',
    emoji: '🇨🇱',
    country: 'Chile',
  },
  {
    code: 'CLP',
    emoji: '🇨🇱',
    country: 'Chile',
  },
  {
    code: 'CNY',
    emoji: '🇨🇳',
    country: 'China',
  },
  {
    code: 'COP',
    emoji: '🇨🇴',
    country: 'Colombia',
  },
  {
    code: 'CRC',
    emoji: '🇨🇷',
    country: 'Costa Rica',
  },
  {
    code: 'CUP',
    emoji: '🇨🇺',
    country: 'Cuba',
  },
  {
    code: 'CHW',
    emoji: '🇨🇭',
    country: 'Switzerland',
  },
  {
    code: 'CHF',
    emoji: '🇨🇭',
    country: 'Switzerland',
  },
  {
    code: 'CHE',
    emoji: '🇨🇭',
    country: 'Switzerland',
  },
  {
    code: 'ANG',
    emoji: '🇨🇼',
    country: 'Curacao',
  },
  {
    code: 'AMD',
    emoji: '🇦🇲',
    country: 'Armenia',
  },
  {
    code: 'AUD',
    emoji: '🇦🇺',
    country: 'Australia',
  },
  {
    code: 'AZN',
    emoji: '🇦🇿',
    country: 'Azerbaijan',
  },
  {
    code: 'BOV',
    emoji: '🇧🇴',
    country: 'Bolivia, Plurinational State Of',
  },
  {
    code: 'BRL',
    emoji: '🇧🇷',
    country: 'Brazil',
  },
  {
    code: 'BND',
    emoji: '🇧🇳',
    country: 'Brunei Darussalam',
  },
  {
    code: 'BSD',
    emoji: '🇧🇸',
    country: 'Bahamas',
  },
  {
    code: 'BIF',
    emoji: '🇧🇮',
    country: 'Burundi',
  },
  {
    code: 'BGN',
    emoji: '🇧🇬',
    country: 'Bulgaria',
  },
  {
    code: 'BWP',
    emoji: '🇧🇼',
    country: 'Botswana',
  },
  {
    code: 'BZD',
    emoji: '🇧🇿',
    country: 'Belize',
  },
  {
    code: 'COU',
    emoji: '🇨🇴',
    country: 'Colombia',
  },
  {
    code: 'CUC',
    emoji: '🇨🇺',
    country: 'Cuba',
  },
  {
    code: 'CVE',
    emoji: '🇨🇻',
    country: 'Cabo Verde',
  },
  {
    code: 'CZK',
    emoji: '🇨🇿',
    country: 'Czech Republic',
  },
  {
    code: 'CDF',
    emoji: '🇨🇩',
    country: 'Democratic Republic Of Congo',
  },
  {
    code: 'DJF',
    emoji: '🇩🇯',
    country: 'Djibouti',
  },
  {
    code: 'DKK',
    emoji: '🇩🇰',
    country: 'Denmark',
  },
  {
    code: 'DOP',
    emoji: '🇩🇴',
    country: 'Dominican Republic',
  },
  {
    code: 'DZD',
    emoji: '🇩🇿',
    country: 'Algeria',
  },
  {
    code: 'EGP',
    emoji: '🇪🇬',
    country: 'Egypt',
  },
  {
    code: 'ERN',
    emoji: '🇪🇷',
    country: 'Eritrea',
  },
  {
    code: 'ETB',
    emoji: '🇪🇹',
    country: 'Ethiopia',
  },
  {
    code: 'EUR',
    emoji: '🇪🇺',
    country: 'European Union',
  },
  {
    code: 'FJD',
    emoji: '🇫🇯',
    country: 'Fiji',
  },
  {
    code: 'FKP',
    emoji: '🇫🇰',
    country: 'Falkland Islands',
  },
  {
    code: 'GEL',
    emoji: '🇬🇪',
    country: 'Georgia',
  },
  {
    code: 'GHS',
    emoji: '🇬🇭',
    country: 'Ghana',
  },
  {
    code: 'GIP',
    emoji: '🇬🇮',
    country: 'Gibraltar',
  },
  {
    code: 'GMD',
    emoji: '🇬🇲',
    country: 'Gambia',
  },
  {
    code: 'GTQ',
    emoji: '🇬🇹',
    country: 'Guatemala',
  },
  {
    code: 'GNF',
    emoji: '🇬🇳',
    country: 'Guinea',
  },
  {
    code: 'GYD',
    emoji: '🇬🇾',
    country: 'Guyana',
  },
  {
    code: 'HNL',
    emoji: '🇭🇳',
    country: 'Honduras',
  },
  {
    code: 'HKD',
    emoji: '🇭🇰',
    country: 'Hong Kong',
  },
  {
    code: 'HTG',
    emoji: '🇭🇹',
    country: 'Haiti',
  },
  {
    code: 'HUF',
    emoji: '🇭🇺',
    country: 'Hungary',
  },
  {
    code: 'INR',
    emoji: '🇮🇳',
    country: 'India',
  },
  {
    code: 'IQD',
    emoji: '🇮🇶',
    country: 'Iraq',
  },
  {
    code: 'IRR',
    emoji: '🇮🇷',
    country: 'Iran, Islamic Republic Of',
  },
  {
    code: 'ISK',
    emoji: '🇮🇸',
    country: 'Iceland',
  },
  {
    code: 'ILS',
    emoji: '🇮🇱',
    country: 'Israel',
  },
  {
    code: 'IDR',
    emoji: '🇮🇩',
    country: 'Indonesia',
  },
  {
    code: 'JMD',
    emoji: '🇯🇲',
    country: 'Jamaica',
  },
  {
    code: 'JOD',
    emoji: '🇯🇴',
    country: 'Jordan',
  },
  {
    code: 'JPY',
    emoji: '🇯🇵',
    country: 'Japan',
  },
  {
    code: 'KES',
    emoji: '🇰🇪',
    country: 'Kenya',
  },
  {
    code: 'KHR',
    emoji: '🇰🇭',
    country: 'Cambodia',
  },
  {
    code: 'KMF',
    emoji: '🇰🇲',
    country: 'Comoros',
  },
  {
    code: 'KPW',
    emoji: '🇰🇵',
    country: "Korea, Democratic People's Republic Of",
  },
  {
    code: 'KRW',
    emoji: '🇰🇷',
    country: 'Korea, Republic Of',
  },
  {
    code: 'KWD',
    emoji: '🇰🇼',
    country: 'Kuwait',
  },
  {
    code: 'KYD',
    emoji: '🇰🇾',
    country: 'Cayman Islands',
  },
  {
    code: 'KGS',
    emoji: '🇰🇬',
    country: 'Kyrgyzstan',
  },
  {
    code: 'KZT',
    emoji: '🇰🇿',
    country: 'Kazakhstan',
  },
  {
    code: 'LAK',
    emoji: '🇱🇦',
    country: "Lao People's Democratic Republic",
  },
  {
    code: 'LBP',
    emoji: '🇱🇧',
    country: 'Lebanon',
  },
  {
    code: 'LRD',
    emoji: '🇱🇷',
    country: 'Liberia',
  },
  {
    code: 'LSL',
    emoji: '🇱🇸',
    country: 'Lesotho',
  },
  {
    code: 'LYD',
    emoji: '🇱🇾',
    country: 'Libya',
  },
  {
    code: 'MGA',
    emoji: '🇲🇬',
    country: 'Madagascar',
  },
  {
    code: 'MNT',
    emoji: '🇲🇳',
    country: 'Mongolia',
  },
  {
    code: 'MVR',
    emoji: '🇲🇻',
    country: 'Maldives',
  },
  {
    code: 'MXN',
    emoji: '🇲🇽',
    country: 'Mexico',
  },
  {
    code: 'MMK',
    emoji: '🇲🇲',
    country: 'Myanmar',
  },
  {
    code: 'NAD',
    emoji: '🇳🇦',
    country: 'Namibia',
  },
  {
    code: 'NIO',
    emoji: '🇳🇮',
    country: 'Nicaragua',
  },
  {
    code: 'MKD',
    emoji: '🇲🇰',
    country: 'North Macedonia',
  },
  {
    code: 'MDL',
    emoji: '🇲🇩',
    country: 'Moldova',
  },
  {
    code: 'MOP',
    emoji: '🇲🇴',
    country: 'Macao',
  },
  {
    code: 'MAD',
    emoji: '🇲🇦',
    country: 'Morocco',
  },
  {
    code: 'MRO',
    emoji: '🇲🇷',
    country: 'Mauritania',
  },
  {
    code: 'MUR',
    emoji: '🇲🇺',
    country: 'Mauritius',
  },
  {
    code: 'MWK',
    emoji: '🇲🇼',
    country: 'Malawi',
  },
  {
    code: 'MXV',
    emoji: '🇲🇽',
    country: 'Mexico',
  },
  {
    code: 'MYR',
    emoji: '🇲🇾',
    country: 'Malaysia',
  },
  {
    code: 'MZN',
    emoji: '🇲🇿',
    country: 'Mozambique',
  },
  {
    code: 'NGN',
    emoji: '🇳🇬',
    country: 'Nigeria',
  },
  {
    code: 'NOK',
    emoji: '🇳🇴',
    country: 'Norway',
  },
  {
    code: 'NPR',
    emoji: '🇳🇵',
    country: 'Nepal',
  },
  {
    code: 'NZD',
    emoji: '🇳🇿',
    country: 'New Zealand',
  },
  {
    code: 'OMR',
    emoji: '🇴🇲',
    country: 'Oman',
  },
  {
    code: 'PAB',
    emoji: '🇵🇦',
    country: 'Panama',
  },
  {
    code: 'PEN',
    emoji: '🇵🇪',
    country: 'Peru',
  },
  {
    code: 'PGK',
    emoji: '🇵🇬',
    country: 'Papua New Guinea',
  },
  {
    code: 'PHP',
    emoji: '🇵🇭',
    country: 'Philippines',
  },
  {
    code: 'PKR',
    emoji: '🇵🇰',
    country: 'Pakistan',
  },
  {
    code: 'PLN',
    emoji: '🇵🇱',
    country: 'Poland',
  },
  {
    code: 'PYG',
    emoji: '🇵🇾',
    country: 'Paraguay',
  },
  {
    code: 'QAR',
    emoji: '🇶🇦',
    country: 'Qatar',
  },
  {
    code: 'RON',
    emoji: '🇷🇴',
    country: 'Romania',
  },
  {
    code: 'RUB',
    emoji: '🇷🇺',
    country: 'Russia',
  },
  {
    code: 'RWF',
    emoji: '🇷🇼',
    country: 'Rwanda',
  },
  {
    code: 'SAR',
    emoji: '🇸🇦',
    country: 'Saudi Arabia',
  },
  {
    code: 'RSD',
    emoji: '🇷🇸',
    country: 'Serbia',
  },
  {
    code: 'SGD',
    emoji: '🇸🇬',
    country: 'Singapore',
  },
  {
    code: 'SLL',
    emoji: '🇸🇱',
    country: 'Sierra Leone',
  },
  {
    code: 'SOS',
    emoji: '🇸🇴',
    country: 'Somalia',
  },
  {
    code: 'SSP',
    emoji: '🇸🇸',
    country: 'South Sudan',
  },
  {
    code: 'SEK',
    emoji: '🇸🇪',
    country: 'Sweden',
  },
  {
    code: 'SDG',
    emoji: '🇸🇩',
    country: 'Sudan',
  },
  {
    code: 'SCR',
    emoji: '🇸🇨',
    country: 'Seychelles',
  },
  {
    code: 'SBD',
    emoji: '🇸🇧',
    country: 'Solomon Islands',
  },
  {
    code: 'LKR',
    emoji: '🇱🇰',
    country: 'Sri Lanka',
  },
  {
    code: 'STD',
    emoji: '🇸🇹',
    country: 'Sao Tome and Principe',
  },
  {
    code: 'SRD',
    emoji: '🇸🇷',
    country: 'Suriname',
  },
  {
    code: 'SYP',
    emoji: '🇸🇾',
    country: 'Syrian Arab Republic',
  },
  {
    code: 'SZL',
    emoji: '🇸🇿',
    country: 'Eswatini',
  },
  {
    code: 'THB',
    emoji: '🇹🇭',
    country: 'Thailand',
  },
  {
    code: 'TJS',
    emoji: '🇹🇯',
    country: 'Tajikistan',
  },
  {
    code: 'TOP',
    emoji: '🇹🇴',
    country: 'Tonga',
  },
  {
    code: 'TTD',
    emoji: '🇹🇹',
    country: 'Trinidad And Tobago',
  },
  {
    code: 'TRY',
    emoji: '🇹🇷',
    country: 'Turkey',
  },
  {
    code: 'TND',
    emoji: '🇹🇳',
    country: 'Tunisia',
  },
  {
    code: 'TMT',
    emoji: '🇹🇲',
    country: 'Turkmenistan',
  },
  {
    code: 'TWD',
    emoji: '🇹🇼',
    country: 'Taiwan',
  },
  {
    code: 'TZS',
    emoji: '🇹🇿',
    country: 'Tanzania, United Republic Of',
  },
  {
    code: 'UGX',
    emoji: '🇺🇬',
    country: 'Uganda',
  },
  {
    code: 'UAH',
    emoji: '🇺🇦',
    country: 'Ukraine',
  },
  {
    code: 'GBP',
    emoji: '🇬🇧',
    country: 'United Kingdom',
  },
  {
    code: 'AED',
    emoji: '🇦🇪',
    country: 'United Arab Emirates',
  },
  {
    code: 'USD',
    emoji: '🇺🇸',
    country: 'United States',
  },
  {
    code: 'UYI',
    emoji: '🇺🇾',
    country: 'Uruguay',
  },
  {
    code: 'UYU',
    emoji: '🇺🇾',
    country: 'Uruguay',
  },
  {
    code: 'UZS',
    emoji: '🇺🇿',
    country: 'Uzbekistan',
  },
  {
    code: 'VEF',
    emoji: '🇻🇪',
    country: 'Venezuela, Bolivarian Republic Of',
  },
  {
    code: 'VND',
    emoji: '🇻🇳',
    country: 'VietNam',
  },
  {
    code: 'VUV',
    emoji: '🇻🇺',
    country: 'Vanuatu',
  },
  {
    code: 'WST',
    emoji: '🇼🇸',
    country: 'Samoa',
  },
  {
    code: 'XAF',
    emoji: '🇨🇫',
    country: 'Central African Republic',
  },
  {
    code: 'XCD',
    emoji: '🇦🇬',
    country: 'Antigua And Barbuda',
  },
  {
    code: 'XOF',
    emoji: '🇧🇫',
    country: 'Burkina Faso',
  },
  {
    code: 'XPF',
    emoji: '🇳🇨',
    country: 'New Caledonia',
  },
  {
    code: 'YER',
    emoji: '🇾🇪',
    country: 'Yemen',
  },
  {
    code: 'ZAR',
    emoji: '🇿🇦',
    country: 'South Africa',
  },
  {
    code: 'ZMW',
    emoji: '🇿🇲',
    country: 'Zambia',
  },
] as const

export const getCurrencyByCode = (code: Currency['code']) => {
  return CURRENCIES.find((c) => c.code === code)
}

export const currencyCodeSchema = z.enum(CURRENCIES.map((c) => c.code))

export type Currency = (typeof CURRENCIES)[number]
