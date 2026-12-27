# Border Radius Previewer

A small web app that shows how the CSS `border-radius` property changes the shape of a box, live while you move the sliders.

**[Live demo](https://staceyediagbonya-netizen.github.io/Border-Radius-Previewer/)**

## Features

- Live preview of the box
- Horizontal and vertical radius for each corner (8 values in total)
- Copy the resulting CSS to the clipboard with one click

## Getting Started

No installation needed. Download the project and open `index.html` in your browser.

## Example Output

```css
border-radius: 20px 45px 10px 80px / 30px 20px 60px 40px;
```

The values before the `/` are the horizontal radii, the values after it are the vertical radii. Both go clockwise, starting at the top left corner.

## Built With

- HTML
- CSS
- JavaScript

## What I Learned

- Reacting to user input with `addEventListener`
- Changing CSS styles with JavaScript
- Avoiding repeated code by using functions with parameters
- Copying text with the Clipboard API
- Publishing a website with GitHub Pages

## Credits

Project idea from [app-ideas](https://github.com/florinpop17/app-ideas).