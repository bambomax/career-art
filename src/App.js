import React from 'react'
// libs
import isEqual from 'lodash/isEqual'
// components
import Select from './components/UI/Select'
// theme
import { Title } from './styles'
// const
import { serviceUrl, termsUrl, stylesUrl } from './constants/url'

const App = () => {
  const [serviceOptions, setServiceOptions] = React.useState([])
  const [selectedServiceOption, setSelectedServiceOption] = React.useState(null)

  const [brandOptions, setBrandOptions] = React.useState([])
  const [selectedBrandOption, setSelectedBrandOption] = React.useState(null)

  const [styleOptions, setStyleOptions] = React.useState([])
  const [selectedStyleOption, setSelectedStyleOption] = React.useState(null)

  const parseUrl = () => {
    const url = window.location.pathname
    const splitted = url.split('/')

    const service = splitted.find(str => str.startsWith('s-'))
    const serviceValue = service && service.replace('s-', '')

    const brand = splitted.find(str => str.startsWith('b-'))
    const brandValue = brand && brand.replace('b-', '')

    const style = splitted.find(str => str.startsWith('st-'))
    const styleValue = style && style.replace('st-', '')

    return {
      service: serviceValue,
      brand: brandValue,
      style: styleValue
    }
  }

  const loadServiceData = async () => {
    try {
      const response = await fetch(serviceUrl, {
        cache: 'no-store'
      })
      const responseData = await response.json()
      const serviceResponseData = responseData.data.map(({ label, slug }) => ({ label, value: slug }))

      if (!isEqual(serviceOptions, serviceResponseData)) {
        setServiceOptions(serviceResponseData)
      }

      const { service } = parseUrl()
      if (service) {
        const selectedOption = serviceResponseData.find(i => i.value === service)
        setSelectedServiceOption(selectedOption)
        loadBrandData()
      }
    } catch (error) {
      console.log('getServiceData, error: ', error)
    }
  }

  const loadBrandData = async () => {
    try {
      const response = await fetch(termsUrl, {
        cache: 'no-store'
      })
      const responseData = await response.json()
      const brandResponseData = responseData.data.map(({ label, slug }) => ({ label, value: slug }))

      if (!isEqual(brandOptions, brandResponseData)) {
        setBrandOptions(brandResponseData)
      }

      const { brand } = parseUrl()
      if (brand) {
        const selectedOption = brandResponseData.find(i => i.value === brand)
        setSelectedBrandOption(selectedOption)
        loadStyleData()
      }
    } catch (error) {
      console.log('getBrandData, error: ', error)
    }
  }

  const loadStyleData = async () => {
    try {
      const response = await fetch(stylesUrl, {cache: 'no-store'})
      const responseData = await response.json()
      const styleResponseData = responseData.data.map(({ label, slug }) => ({ label, value: slug }))

      if (!isEqual(styleOptions, styleResponseData)) {
        setStyleOptions(styleResponseData)
      }

      const { style } = parseUrl()
      if (style) {
        const selectedOption = styleResponseData.find(i => i.value === style)
        setSelectedStyleOption(selectedOption)
      }
    } catch (error) {
      console.log('getStyleData, error: ', error)
    }
  }

  React.useEffect(() => {
    const { brand, style } = parseUrl()

    loadServiceData()
    if (brand) loadBrandData()
    if (style) loadStyleData()
  }, [])

  const handleSelectServiceOption = option => {
    setSelectedServiceOption(option)
    loadBrandData()

    const { service } = parseUrl()

    const oldServiceUrl = `/s-${service}`
    let updatedUrl = `/s-${option.value}`

    if (service) {
      updatedUrl = window.location.pathname.replace(oldServiceUrl, `/s-${option.value}`)
    }
    window.history.pushState(null, null, updatedUrl)
  }

  const handleSelectBrandOption = option => {
    setSelectedBrandOption(option)
    loadStyleData()

    const { brand } = parseUrl()

    const oldBrandUrl = `/b-${brand}`
    let updatedUrl = `${window.location.pathname}/b-${option.value}`

    if (brand) {
      updatedUrl = window.location.pathname.replace(oldBrandUrl, `/b-${option.value}`)
    }
    window.history.pushState(null, null, updatedUrl)
  }

  const handleSelectStyleOption = option => {
    setSelectedStyleOption(option)

    const { style } = parseUrl()

    const oldStyleUrl = `/st-${style}`
    let updatedUrl = `${window.location.pathname}/st-${option.value}`

    if (style) {
      updatedUrl = window.location.pathname.replace(oldStyleUrl, `/st-${option.value}`)
    }
    window.history.pushState(null, null, updatedUrl)
  }

  return (
    <>
      <Title>Career Art test</Title>
      <Select
        title='Service'
        autoFocus
        options={serviceOptions}
        onChange={React.useCallback(handleSelectServiceOption, [])}
        value={selectedServiceOption}
      />
      <Select
        title='Brand'
        isDisabled={!selectedServiceOption}
        options={brandOptions}
        onChange={React.useCallback(handleSelectBrandOption, [])}
        value={selectedBrandOption}
      />
      <Select
        title='Style'
        isDisabled={!selectedServiceOption || !selectedBrandOption}
        options={styleOptions}
        onChange={React.useCallback(handleSelectStyleOption, [])}
        value={selectedStyleOption}
      />
    </>
  )
}

export default React.memo(App)
