.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1021 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1021 demo
grafico:
	./bin/ara1021 grafico assets/grafico.svg
serve:
	./bin/ara1021 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1021 grafico /tmp/ara1021-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1021-grafico-check.svg
	./bin/ara1021 demo > /dev/null
	./bin/ara1021 guide exemplo/day.json > /dev/null
clean:
	rm -rf node_modules dist
