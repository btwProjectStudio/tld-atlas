# BPS Maps · r10

Use the matching r10 source archive with Playwright and a Chromium executable. From its root, set BROWSER_EXE to the executable and PYTHONPATH to the tests directory containing smoke.py. Run the scripts against the local dist/index.html. Each uses an isolated browser context.

- first.py prints width and rows with angle, synchronous work, first rAF callback, settled rAF callback (milliseconds) and whether a worker was pending after the first callback.
- lang.py checks the position of a result after expanding three batches and changing language. Columns give action, offset, list overflow, document overflow and button count.
- memory.py prints width, JS heap in MiB after forced garbage collection, browser DOM counters and three cache sizes. Samples follow 2, 12, 22, 32 and 42 loops.

These scripts measure a software browser in the test environment. They cannot establish GPU load or input-to-photon latency.
