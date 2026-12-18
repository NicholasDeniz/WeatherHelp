import { useState, useEffect, useRef } from 'react';

import searchCities from './api/searchCities'

export default function CitySearchBar(props) {

    // Start with an empty list. setCityResults saves the latest matches.
    const [cityResults, setCityResults] = useState([])
    // The search starts closed. Typing opens it so the effect can look up suggestions.
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    // Record the text that produced the saved results or error. The dropdown can
    // compare it with the current query to know whether a newer search is pending.
    const [completedQuery, setCompletedQuery] = useState('');
    // useState gives you the saved value first and the function that updates it second.
    // Start with empty text. setCityInput saves what the user types.
    const [cityInput, setCityInput] = useState('')
    // ref={searchBox} puts the wrapper div in searchBox.current so we can check clicks.
    const searchBox = useRef(null);

    // Use the trimmed text for searching. cityInput still holds what the user typed.
    const query = cityInput.trim();
    // App gives this setter to the search bar so it can report or clear a search error.
    const { setCitySearchError } = props;

    // A text change updates the input and opens the suggestions for that query.
    function handleCityInput(value) {
        setCityInput(value);
        setIsSearchOpen(true);
    }

    // Fill the input with the chosen name, close suggestions, and send the whole place to App.
    function handleCitySelection(place) {
        setCityInput(place.name);
        setIsSearchOpen(false);
        props.setSelectedCity(place);
    }

    // isSearchOpen and query control when to look up places. The effect also uses App's error setter.
    useEffect(function () {
        // Wait until the search is open and the user has typed at least three characters.
        if (!isSearchOpen || query.length < 3) return;

        // Each run gets its own flag so an older response cannot overwrite newer results.
        let ignore = false;

        // Give the user 300 ms to finish typing before asking Open-Meteo for matches.
        const timer = window.setTimeout(async function () {
        try {
            const matches = await searchCities(query);
            if (ignore) return;

            // The API can omit results when there are no matches. ?? provides an empty list.
            setCityResults(matches.results ?? []);
            setCitySearchError(null);
        } catch (error) {
            if (ignore) return;

            setCityResults([]);
            setCitySearchError(error);
        }

        // Mark this query complete after success or failure so the loading message can end.
        setCompletedQuery(query);
        }, 300);

        // When this effect is replaced or the search bar is removed, stop the pending timer.
        // If a request already started, skip its result or error when it finishes.
        return function () {
            window.clearTimeout(timer);
            ignore = true;
        };
    }, [isSearchOpen, query, setCitySearchError]);

    // Register the browser listener after React puts the search box on the page.
    useEffect(function () {
        function closeOutside(event) {
            // event.target is where the press happened. !contains means it was outside.
            if (searchBox.current && !searchBox.current.contains(event.target)) {
                setIsSearchOpen(false);
            }
        }

        // document represents the page. A pointerdown can come from a mouse, touch, or pen.
        document.addEventListener('pointerdown', closeOutside);
        // This returned function is cleanup. Unregister the same event and callback.
        return function () {
            document.removeEventListener('pointerdown', closeOutside);
        };
    }, [setIsSearchOpen]);

    // Pick the dropdown message. An empty status lets the result buttons appear.
    let status = '';

    if (completedQuery != query) {
        status = 'Searching...';
    } else if (props.citySearchError) {
        status = 'City search is unavailable. Try again.';
    } else if (cityResults.length === 0) {
        status = 'No matching locations.';
    }

    return (
        <div
            className="city-search"
            role="search"
            ref={searchBox}
            onKeyDown={function (event) {
                if (event.key === 'Escape') setIsSearchOpen(false);
            }}
        >
            {/* The input shows this component's cityInput. When you type, event.target.value
                gives handleCityInput the new text to save. */}
            <input
                type="search"
                aria-label="Search by city or ZIP code"
                placeholder="Search by city or ZIP code"
                value={cityInput}
                onFocus={() => setIsSearchOpen(true)}
                onChange={(event) => handleCityInput(event.target.value)}
            /> 

            {/* Show the dropdown when the search is open and the trimmed text has at least three characters. */}
            {isSearchOpen && query.length >= 3 && (
                <div className="city-search-dropdown">
                    {status && <p role="status">{status}</p>}

                    {/* When the status is empty, turn each matching place into one button. */}
                    {!status && cityResults.map(function (place) {
                        // admin1 is the state or region. filter(Boolean) drops missing name parts.
                        // join(', ') puts a comma and space between the parts that are left.
                        const label = [place.name, place.admin1, place.country]
                            .filter(Boolean)
                            .join(', ');
                        // The key helps React identify each button. App uses the coordinates in
                        // the place object to fetch the forecast after a click.
                        return (
                            <button
                                key={place.id}
                                type="button"
                                onClick={() => handleCitySelection(place)}
                            >
                                {label}
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
}