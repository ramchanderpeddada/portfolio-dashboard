# Challenges I faced

## 1. No official API for the stock data

Yahoo Finance doesn't have an official public API. I used its public chart endpoint
(the one their own website uses), which returns the current price and needs no API key.
P/E ratio and latest earnings are quarterly numbers that don't change during the day, so
I keep them next to each stock instead of fetching them every refresh.

## 2. The browser can't call Yahoo directly

If I fetch Yahoo from the React app, the request is blocked by CORS, and it would also
expose the request in the browser. So I put the fetching in a small Node function
(`api/portfolio.js`). The React app only talks to my own `/api/portfolio`.

## 3. It worked on my machine but failed once deployed

My first attempt used a popular Yahoo library. It used Yahoo's "crumb"-protected
endpoint, which Yahoo blocks from cloud/datacenter servers, so the deployed version
returned an error every time even though it worked locally. I switched to the public
chart endpoint, which works from anywhere. Lesson: a working local build doesn't prove
the deployed version works — I had to test the real deployment.

## 4. Not hammering Yahoo every 15 seconds

The page refreshes every 15 seconds. I fetch all the stocks in parallel in one round
(Promise.all) instead of one slow request after another, and if a single stock fails to
load it just shows "—" instead of breaking the whole table.

## 5. Numbers that look wrong but aren't

A few stocks (like HDFC Bank and Bajaj Finance) show big losses. That's because the buy
price in the sheet is from before a stock split / bonus, so the old price and the new
price aren't directly comparable. It's a data thing, not a bug in the calculation.

## What I'd improve with more time

- Let the user upload their own holdings instead of keeping them in the code.
- Add a small chart per stock.
- A second price source to cross-check Yahoo.
