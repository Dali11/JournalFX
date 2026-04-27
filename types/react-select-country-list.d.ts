declare module 'react-select-country-list' {
  type CountryOption = {
    label: string;
    value: string;
  };

  interface CountryList {
    getData(): CountryOption[];
    getLabels(): string[];
    getValues(): string[];
  }

  export default function countryList(): CountryList;
}