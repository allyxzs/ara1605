.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1605 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1605 demo

grafico:
	./bin/ara1605 grafico > assets/grafico.svg

serve:
	./bin/ara1605 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1605 grafico > /tmp/ara1605-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1605-grafico-check.svg
	./bin/ara1605 demo > /dev/null
	./bin/ara1605 titrate exemplo/titulacao.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
