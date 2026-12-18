# WeatherHelp - Documentation

I'm building WeatherHelp to learn how a weather dashboard works. Type a city or ZIP code in the top bar and pick a result. You'll see the current temperature and wind speed, and you can scroll through the next 24 hours. The app gets its weather and location data from Open-Meteo.

## How to run

With Node.js and npm installed, open PowerShell in the WeatherHelp folder and run these commands. Use `npm install` the first time you set up the app or when the packages change.

```powershell
cd client
npm install
npm run dev
```

Open the address Vite prints in the terminal and leave the terminal running. Press **Ctrl+C** to stop it. If PowerShell blocks the `npm` command, use `npm.cmd install` and `npm.cmd run dev`.

From `client`, run `npm run lint` to check the code or `npm run build` to prepare the app's files in `dist`. After building, use `npm run preview` to open that version on your computer.

## Frontend workflow

1. **Open the page.** `main.jsx` starts React and loads the page styles. `App` shows WeatherHelp and the search box at the top. The weather panel appears when the forecast for the city you picked comes back. [React entry point](client/src/main.jsx) [App](client/src/App.jsx)
2. **Type a city or ZIP code.** `CitySearch` passes the text to `handleCityInput` in `App`. `App` trims spaces from the ends. With the dropdown open and at least three characters left, it waits 300 ms before searching. If you keep typing or close the dropdown, it cancels the timer. If the old search already went out, it skips that result when it comes back. [App search logic](client/src/App.jsx)
3. **Read the suggestions.** `searchCities` puts the search text into an API address and asks Open-Meteo for matches. The dropdown says **Searching...** while you wait. Then it shows matching places, **No matching locations**, or an error. A result shows its name, region, and country when available. Press **Escape** or click outside to close the list. [City search helper](client/src/api/searchCities.js) [Search dropdown](client/src/CitySearch.jsx)
4. **Pick a place.** Click a result or use **Tab** and **Enter**. `handleCitySelection` puts the city name in the search box and closes the list. `handlePlaceClick` gives the city's coordinates to `cityForecast`. It asks for the current temperature and wind speed, plus temperature, humidity, and wind speed for each hour. The response gives temperatures in Fahrenheit and times in the city's time zone. [Forecast helper](client/src/api/cityForecast.js)
5. **See the forecast.** `App` saves the chosen `place` and its `forecast` together in `selectedWeather`. The panel gives both to `CurrentWeather`, which shows the city, forecast time, temperature, and wind speed. It gives the forecast to `HourlyForecast` to build the row of hours. [Forecast panel](client/src/TodaysWeatherPanel/TodaysWeatherPanel.jsx) [Current weather](client/src/TodaysWeatherPanel/CurrentWeather.jsx)
6. **Scroll through the next 24 hours.** The **Now** tile uses the current reading. The hourly list also starts with the current hour, so `slice(1, 25)` skips it and takes the following 24 times. The shortened list starts counting at zero again, so `index + 1` finds the right temperature in the original list. Scroll sideways or **Tab** to the row and use the arrow keys. [Hourly forecast](client/src/TodaysWeatherPanel/HourlyForecast.jsx) [Layout styles](client/src/App.css)
7. **Check what went wrong.** If Open-Meteo returns an error, the app shows a message in the dropdown for city searches or below the bar for forecasts. The message clears after a successful retry. To see what the API sent back, open DevTools, go to **Network**, select the `search` or `forecast` request, and open **Response**.

## Stack used

- **React** shows the search dropdown and forecast. It remembers the city and weather you picked in state.
- **Vite** lets me run the app on my computer, see changes as I save code, and build the files for a release.
- **Open-Meteo** supplies location matches, current weather, and hourly forecasts.
- **Node.js and npm** run the tools I use to work on the app. npm also installs the packages the project uses.
- **Express** is installed in `server` for planned backend work. The server entry file is empty, and the current app makes its weather requests from the browser.

## Planned features

- Add weather conditions and icons to the current and hourly forecast.
- Add daily highs and lows and a multi-day forecast.
- Save favorite cities.
- Customizable forecast
- Store search history.
- Add user login.

## GitHub instructions

Run these commands from your project folder.

```powershell
git status
git add .
git diff --staged
git commit -m "Describe what changed"
git push
```

- `git status` shows your branch and which files changed.
- `git add .` chooses the changes in this folder and its subfolders for the next commit. Use `git add path/to/file` to choose one file.
- `git diff --staged` lets you review what will go into the commit.
- `git commit` saves the staged changes locally. Replace the example message with a short description of your work.
- `git push` sends your commits to GitHub. If Git says your branch has no upstream, run `git push -u origin your-branch-name` with your actual branch name.

## Command notes

- npm install - installs the dependencies listed in package.json.
- git status - shows the current branch, staged and unstaged changes, and untracked files.
- git add . - Stages changed files so Git is ready to commit them.
- . - means the current folder in a path like git add .
- npm create vite@latest - Starts the Vite project creator.
- Ctrl + C - stops the running command in the terminal, such as the Vite dev server.
- npm run dev - starts the Vite dev server and prints the local URL for the app.
- pwd - shows current folder path, helpful to see where I am.
- cd folder-name - changes to the named folder.
- cd .. - moves up to the parent folder.
- mkdir folder-name - creates a folder.
- git log --oneline - sees commit history.
- git branch - see what branch I'm on now.
- git checkout main - switches to the main branch.
- git add . followed by git commit -m "Set up React client" - stages changes, then saves the staged snapshot with a message.
- git push origin setup-client - pushes the local setup-client branch to origin.
- git pull origin main - brings changes from the remote main branch into the branch I'm on now.
- npm install axios - installs a specific package
- npm uninstall axios - uninstalls a specific package
- npm init -y - creates a package.json for my backend
- npm install express cors dotenv - installs the backend packages listed in this project's server folder.
- node index.js - runs index.js from the current folder.
- npm run lint - checks the client code with ESLint for issues such as unused variables and undefined names.
- npm run build - builds the client into the dist folder.
- npm run preview - serves that build locally after npm run build.
- npm.cmd run dev - runs the dev script through the Windows npm command launcher in PowerShell.
- git diff - shows edits to files Git already tracks that I haven't staged yet.
- git switch -c branch-name - creates a new branch and switches to it.

## Terms and function notes

### JavaScript basics

- `const` and `let` - Give a value a name. Use `const` when that name keeps the value you gave it and `let` when you plan to assign it a new value.
- Object, property, array, and index - An object groups named properties like `place.name`. An array is a list, and its first item is at index `0`.
- Function, parameter, argument, and return - A function is code I can call. In `function handleCityInput(value)`, `value` is the parameter. In `handleCityInput('Cor')`, `'Cor'` is the argument I pass in. `return` can send a result back.
- Callback and `=>` - A callback is a function you pass to other code to call. The arrow in `() => props.onPlaceSelect(place)` defines the function React calls on click.
- `===`, `!==`, `!=`, and `typeof` - Strict equality and inequality compare values without type conversion. `!=` can convert types before comparing. `typeof` reports a value's type.
- `&&`, `||`, `!`, and `? :` - Mean and, or, not, and choose between two values. In JSX, `showDropdown && (...)` displays the dropdown when the condition is true.
- `null`, `undefined`, and `??` - `null` can represent an empty state and `undefined` often means a value is missing. `results ?? []` uses an empty array for either.
- `.trim()` and `.length` - `.trim()` removes whitespace from both ends of a string. `.length` gives the length of a string or the number of items in an array.
- `.split()`, `.join()`, and `.filter(Boolean)` - Split text into pieces, join pieces into text, or keep the items JavaScript treats as true. In search results, `filter(Boolean)` drops missing city details and `join(', ')` puts commas between the rest.
- `.slice(start, end)` and `.map()` - Copy part of an array up to but excluding `end`, or make a new item for each entry. `.slice(1, 25)` takes 24 upcoming times, and `index + 1` finds each temperature in the original array.
- `import`, `export default`, and relative paths - Share code between files. `./` starts in the current file's folder and `../` goes up one folder.

### React, JSX, and the search dropdown

- Component and render - A component is a reusable function that returns JSX. Rendering is React calling it to work out what to display.
- `createRoot().render()` and `StrictMode` - Mount the React app in the browser. StrictMode runs extra development checks, including an extra effect setup and cleanup.
- JSX, braces, and fragments - JSX is the HTML-like layout in a React file. `{ }` insert JavaScript into it, and `<>...</>` group elements together.
- Props - Inputs a parent passes to a child. In `<CitySearch cityInput={cityInput} />`, the left side names the prop and the braces supply the value.
- State and `useState` - React remembers a value between renders. `useState` gives me the current value and a setter that schedules an update.
- `useEffect`, dependencies, and cleanup - An effect runs after React renders the component. Dependencies are the values it watches. When one changes, React cleans up the last run before starting another. Cleanup also runs when the component is removed.
- `useRef` and `.current` - Keep a reference between renders. `ref={searchBox}` puts the browser element into `searchBox.current`.
- DOM, `window`, and `document` - The DOM is the browser's tree of page elements. `window` provides browser features like timers, and `document` represents the page.
- Wrapper, `.contains()`, and `event.target` - A wrapper holds related elements together. `searchBox.current.contains(event.target)` checks whether the pressed element is inside the input-and-dropdown area.
- `addEventListener`, `removeEventListener`, and `pointerdown` - Register and clean up a browser callback. A `pointerdown` is the start of a mouse, touch, or pen press.
- `setTimeout`, `clearTimeout`, and `ignore` - `setTimeout` starts a timer for a function. `clearTimeout` stops the timer using its ID. The search waits 300 ms after typing. If the old request went out, `ignore` tells it to skip updating the results when it comes back.
- Input `value`, `onChange`, and `event.target.value` - React shows the stored text in the input, then the change handler reads the full new text and sends it back to App.
- `onClick`, `onFocus`, and `onKeyDown` - Run a function when a button is clicked, an input gains focus, or a key is pressed. Escape closes the dropdown.
- `onSubmit` and `event.preventDefault()` - The earlier Search form used these to run a handler when submitted and prevent the browser's default form submission.
- `handleCityInput()`, `handleCitySelection()`, and `handlePlaceClick()` - Save the typed text and open suggestions, close them after a pick, then use the chosen coordinates to load the weather.
- `query`, `completedQuery`, and `isSearching` - The trimmed input, the text whose search has finished, and a check that tells the dropdown when it is waiting for another result.
- `key` - An ID React uses to track each item in a rendered list. Search buttons use `place.id` and hourly tiles use the full timestamp.
- `className`, `role`, `aria-label`, and `tabIndex` - Connect elements to CSS, describe their purpose and label to assistive technology, and control keyboard focus. The hourly row uses `tabIndex={0}` so I can Tab to it and scroll.
- `<ul>`, `<li>`, `<span>`, and `<strong>` - An unordered list, one list item, an inline wrapper, and text of strong importance that browsers usually show in bold. One hourly tile is a list item.

### Weather data and API calls

- API, endpoint, and query parameters - The API is how WeatherHelp asks Open-Meteo for data. The endpoint is the address it sends the request to. The options after `?` tell Open-Meteo what to look up or send back.
- Geocoding and `searchCities()` - Turn a city name or ZIP code into matching locations with coordinates. `place.admin1` is the state or region when the search result includes one.
- `cityForecast()`, latitude, and longitude - Request the forecast using the chosen location's north-south and east-west coordinates.
- `selectedWeather` - The object App saves with `place` for the location and `forecast` for the weather response. The panel passes the data to CurrentWeather and HourlyForecast.
- `fetch()`, Promise, `async`, and `await` - `fetch` sends a request. Its Promise represents the result you'll get later. Inside an `async` function, `await` lets that function wait for the answer while the page can still respond.
- `try`, `catch`, and `throw` - Try an operation, catch an error it raises, or raise an error on purpose so the app can show a message.
- `response.ok`, `response.status`, and `response.json()` - Check whether the server reports success, read its code such as `200`, and turn the JSON it sent back into data JavaScript can use.
- `encodeURIComponent()` and template literals - Make typed text safe to include in a URL parameter. Backticks and `${...}` let the app insert values like the city name or coordinates into the URL.
- `current`, `hourly`, and units - Current weather has one reading per field. Hourly weather has matching time and value arrays. `current_units` and `hourly_units` hold labels such as °F.
- `forecast_hours=25` and `timezone=auto` - Request the current hourly slot and 24 more using the selected location's time zone. The Now tile uses the separate `current` reading.
- Timestamp, `Date`, `Z`, and `Intl.DateTimeFormat` - A timestamp is the date and time of a reading. `Z` means UTC. Open-Meteo already gives me the city's clock time, so I add `Z` when reading it and use UTC when formatting it. That keeps `17:00` showing as `5 PM` even if the computer is set to another time zone.
- DevTools Console and Network - `console.log(props)` lets me open and inspect a component's inputs. Network shows the API requests, status codes, and responses.

### CSS and layout

- Selector and declaration - A selector chooses what to style. `.forecast-city` matches a class and `.current-weather-panel p` matches paragraphs inside the panel. A declaration assigns a property its value.
- `px`, `rem`, `vw`, and `vh` - A CSS pixel, a multiple of the root font size, and percentages of the viewport width and height. `1rem` is `16px` with a `16px` root font.
- Padding, border, margin, and `box-sizing` - Padding is inside the border and margin is outside it. With `border-box`, a set width includes the padding and border.
- `max-width`, auto margins, and border radius - Cap the width, share extra space on each side to center a block, and round the corners. The navy and light panels round only their outer corners.
- `calc()`, `clamp()`, and `var()` - Do math in CSS, keep a size between a minimum and maximum, or look up a named CSS value such as `--border`. For `clamp(1rem, 4vw, 4rem)`, the browser tries `4vw` within those limits.
- `font-size`, `font-weight`, and `line-height` - Control the text size, boldness, and height of each line. A unitless line height is multiplied by the font size.
- Flexbox, `justify-content`, `align-items`, `gap`, and `flex-wrap` - Lay out groups in a row, share space along the row, align them across it, leave space between them, and let them wrap onto another row.
- Grid, `grid-auto-flow`, and `grid-auto-columns` - Give hours their own tracks. The hourly row flows across columns and calculates each column's width from the available space.
- `overflow-x: auto`, `overflow-y: auto`, and scroll snap - Scroll horizontally or vertically when content overflows. Scroll snap can help the hourly tiles line up after scrolling.
- `@media` - Apply rules when a condition matches. The hourly row fits six tiles on wide screens and three at a viewport width of `42rem` or less.
- `position: relative`, `position: absolute`, and `z-index` - Use the search box as the point the dropdown lines up with. The dropdown can float below the input without pushing the page down, and `z-index` helps it show above the forecast.
- Gradient, opacity, and background layers - `linear-gradient` fades in a direction and `radial-gradient` spreads around a center. The `rgb(... / 35%)` value sets partial opacity, and `background-size` and `background-repeat` control the rain pattern.

### Project and Git terms

- Frontend and backend - The frontend is what runs in the browser and displays the UI. A backend runs on a server. WeatherHelp's browser calls Open-Meteo directly.
- React, Vite, Node.js, and npm - React builds the UI, Vite runs and builds the client, Node.js runs the development tools, and npm manages packages and runs scripts.
- `package.json` and `package-lock.json` - The first lists packages and scripts. The second records the resolved package versions for repeatable installs.
- Repository, branch, and commit - A repository tracks a project's history. A branch is a line of work, and a commit saves a snapshot of staged changes.
- Staging, remote, and `origin` - Staging selects what goes into the next commit. A remote points to another copy of the repository, and `origin` is the usual name for the GitHub remote.

## Personal Project Notes

6/16/26 - Just installed vite still a bit confused on what it does but from what I see it is useful for React. Starting with the frontend so my first goal will be creating a Weather Dashboard. Letting the user enter a city name and have a search button. It would show the current weather, the city (New York), the temp(70 degrees F), and the condition (clear). The idea will be user types city, user clicks search, app calss backend, backend calls weather API, weather data returns, and then React displays it.

6/16/26 - Minutes after the first post but wanted to seprate from frontend notes to the backend notes. Ran npm init -y and npm install express cors dotenv to get the basic tools setup. Created index.json order for Node to know where the server begins. The backend should get the city name from React/User, use Open-Meteo to trun the city into a longitude and latitude, and send JSOn to React. Something like GET /api/weather?city=Boston.

6/23/26 - My Mentor said it would be better to put the API routing in frontend/client. I thought it would be better to put the API stuff in the backend and leave what the user mainly sees in the front end like html. It makes more sense to have it more direct instead of creating a back and forth. Although putting it in the backend maybe more useful in the long run when API keys, user accounts, and such populate my code.

6/30/26 - Created openMeteoTest.js in order to test the Open Meteo Api's. I set the Open Meteo Url's for both Geocoding and Forecast. I set a city, "Coram", and set a 0 index for testing purposes. The function searchCities will use the geocoding url and input Coram as the city name, getting a json response of different cities. The function cityForecast would use the forecast url to get things like wind direction and temp using the selected city logitude and latitude, getting a json response of the forecast. The main function will first call searchCities using the set city string Coram. Since there will be multiple cities I had to set it to citySuggestion. I took those suggestions and used the set 0 index to get the first result setting it to selectedCity. Now being able to access the longitude and latitude of the selected city I called the cityForecast function with them. I set those results to selectedCityForecast then used console.log it. I also added some error handling with response.ok to throw the error if something went wrong and used response.status to show what went wrong.

10/28/26 - I recently graduated but I wanted to come back and get more practice. I set up Express and started a server on port 3000. I created and tested a GET route. Passed query parameters in city input to the backend. Separated searchCities into a server module and exported it then imported it with require. I connected my route to Open-Meteo and returned matching locations. I added a 400 response and return for missing city input. I then commited it to GitHub.

10/31/26 - My Mentor and I decided to move the api handlers to the frontend. I moved searchCities and cityForecast into client/src/api/. I changed the default exports and imported them into App.jsx. Made the browser call Open Meteo directly. Cleared out the Express server in server/index.js. The flow is now React - search cities - user selects a city - fetch forecase using the coords - display weather

11/18/26 - I connected the city search form to Open-Meteo. React remembers what I type, and event.preventDefault() keeps the page from reloading when I submit the form. I trim spaces from the ends of the query and save the matches in cityResults. I used .map() to make one clickable row per result. Each button shows the place name and region, and React uses the place ID to track the row. Clicking a place sends its latitude and longitude to the forecast function. I verified that it returns hourly weather in the browser console. Next time, I'll work on showing the forecast on the page.

11/25/26 - Changing ideas for the future. Look into using cookies to save on the local storage for a website. Look into local storage for a mobile app, react native may help with that. Make it into a mobile app for ease of use, I want to be able to click on the app and immediatly see the weather. Consider using expo to make a build of the app and use REACT native. Possibly use expo go to skip the subscription for the apple app store publishing. Instead of vite I would be able to use expo instead to build for the browser. 

11/30/26 and 12/1/26 - Learned how to read Open-Meteo’s response, pair hourly values with their timestamps, and save the clicked city and its forecast together in React state. I used that state to display the city name. Requested current weather, displayed the temperature in Fahrenheit using the unit from the API, and added the state to the heading so you can tell Coram, New York from Coram, Montana. I traced how a search result becomes a weather display. I added a Next few hours forecast beneath the current temperature. WeatherHelp now requests four hourly readings in the selected city’s local time and displays the next three with their Fahrenheit temperatures. I used .slice(1, 4) to skip the current hour, .map() to make one row per timestamp, and index + 1 to match each row with the right temperature in the original array. The key idea I worked through was that the first displayed row has index 0 in the shortened list but comes from index 1 in the API response.

12/2/26 - Worked on handling failed city searches and failed forecast requests. Studied what I have so far to gain a better grasp and further cement it.

12/8/26 - I built my first React component, CurrentWeather. I learned more about how App saves the selected city and its forecast in selectedWeather and passes that object to the component as a prop. The component displays the city and state, the forecast's local date and time, the temperature, and the wind speed. I also fixed forecast retries by clearing the error after a successful request. 

I started matching my dashboard mockup by replacing the starter page styles with a rainy and blue background. I trying to learn CSS units, spacing, gradients, and clamp(), and added inline notes to study and refer to. 

12/11/26 - I started changing the city search so suggestions can show as I type. I kept the search logic in App and set it to wait 300 ms after I stop typing, as long as I have at least three characters. I learned how useEffect, setTimeout, and cleanup work together to cancel a waiting timer or ignore results from an older search. I also wrote the handlers for typing and picking a city so I could connect them to CitySearch.

12/12/26 - I finished CitySearch and connected it to App through props. I put the search box in the WeatherHelp top bar, styled the dropdown, and learned how useRef helps check when I click outside of it. I added the daily high and low, wind in mph, and weather codes for future icons to the Open-Meteo request. I matched the daily readings to the city's local date and used Number.isFinite to check both temperatures before rounding and showing them in the current weather panel.
