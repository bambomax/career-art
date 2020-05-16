import React from 'react'
// libs
import Select from 'react-select'
import isEqual from 'lodash/isEqual'
// theme
import { Wrapper, Title } from './styles'

const SelectComponent = ({ title, autoFocus, isDisabled, options, value, onChange }) => (
  <Wrapper>
    <Title>{title}</Title>
    <Select
      isSearchable
      autoFocus={autoFocus}
      isDisabled={isDisabled}
      options={options}
      value={value}
      onChange={onChange}
      noOptionsMessage={() => 'Loading...'}
    />
  </Wrapper>
)

export default React.memo(SelectComponent, isEqual)
