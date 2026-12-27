
# rvm 3.4.1 do gem install jekyll bundler
JEKYLL ?= $(if $(shell command -v rvm),rvm 3.4.1 do) jekyll

all:
	$(JEKYLL) build
	node _scripts/og.cjs

install:
	cp -r _site/* /var/www/blog.dubbelboer.com/

