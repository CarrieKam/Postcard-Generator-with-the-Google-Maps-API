import React, { useState, useMemo } from 'react'

export default function App() {
  const [city, setCity] = useState('Surat,India')
  const [input, setInput] = useState('')

  // The iframe embed URL uses the key at runtime from the built env var
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''

  const iframeSrc = useMemo(() => {
    const q = encodeURIComponent(city)
    return `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${q}`
  }, [city, apiKey])

  function onSubmit(e) {
    e.preventDefault()
    if (input.trim()) setCity(input.trim())
  }

  return (
    <div id="container">
      <div id="left-side">
        <iframe
          title="map"
          width="100%"
          height="100%"
          style={{ border: 0, minHeight: '400px' }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          src={iframeSrc}
        />
      </div>

      <div id="right-side">
        <div id="search_box">
          <form onSubmit={onSubmit}>
            <label htmlFor="city_name">City name: </label>
            <input
              id="city_name"
              name="city_name"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button id="submit_button" type="submit">Bon Voyage</button>
          </form>
        </div>

        <h1 id="heading">{city.replace(',', ', ')}</h1>
        <div id="picture-gallery"></div>
      </div>
    </div>
  )
}
