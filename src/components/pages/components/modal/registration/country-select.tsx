'use client'

import { Select } from 'antd'

import type { Country } from '@features/registration/types'

type CountrySelectProps = {
  countries: Country[]
  id?: string
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
}

const CountrySelect = ({
  countries,
  id,
  placeholder = 'e.g. United Kingdom',
  value,
  onChange,
}: CountrySelectProps) => (
  <Select
    aria-label="Country"
    id={id}
    onChange={onChange}
    optionFilterProp="label"
    options={countries.map((country) => ({
      value: country.code,
      label: country.name,
    }))}
    placeholder={placeholder}
    showSearch
    value={value}
  />
)

export default CountrySelect
