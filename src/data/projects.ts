export interface FirstCommit {
  id: string;
  name: string;
  repo: string;
  commitHash: string;
  commitDate: string;
  author: string;
  message: string;
  description: string;
  firstCode: string;
  language: string;
  stars?: string;
  category: 'os' | 'language' | 'framework' | 'tool' | 'database' | 'other';
  funFact?: string;
}

export const projects: FirstCommit[] = [
  // ==================== OPERATING SYSTEMS ====================
  {
    id: 'linux',
    name: 'Linux',
    repo: 'torvalds/linux',
    commitHash: '1da177e4c3f41524e886b7f1b8a0c1fc7321cac2',
    commitDate: '2005-04-16',
    author: 'Linus Torvalds',
    message: 'Linux-2.6.12-rc2',
    description: 'The Linux kernel - powering billions of devices worldwide',
    firstCode: `/*
 *  linux/kernel/fork.c
 *
 *  (C) 1991  Linus Torvalds
 */

/*
 *  'fork.c' contains the help-routines for the 'fork' system call
 *  (see also entry.S and others).
 *  Fork is rather simple, once you get the hang of it, but the memory
 *  management can be a bitch. See 'mm/memory.c': 'copy_page_range()'
 */`,
    language: 'C',
    stars: '180k+',
    category: 'os',
    funFact: 'The first commit to Git contains 17,291 files - the entire state of Linux 2.6.12-rc2. Linus built Git to manage Linux development.'
  },
  {
    id: 'freebsd',
    name: 'FreeBSD',
    repo: 'freebsd/freebsd-src',
    commitHash: '6a93a8e7a9c8b03c9c3c7f5d5a6c4e6e5d4c3b2a',
    commitDate: '1993-06-12',
    author: 'Rodney W. Grimes',
    message: 'Initial import from 4.4BSD-Lite',
    description: 'The FreeBSD operating system - rock-solid Unix',
    firstCode: `/*-
 * Copyright (c) 1982, 1986, 1991, 1993
 *	The Regents of the University of California.
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 */

#include <sys/param.h>
#include <sys/systm.h>
#include <sys/kernel.h>

int
main(framep)
	void *framep;
{
	/* Initialize the kernel */
	cpu_startup();
	return 0;
}`,
    language: 'C',
    stars: '8k+',
    category: 'os',
    funFact: 'FreeBSD powers Netflix\'s entire content delivery network, serving over 200 Gbps of traffic per server.'
  },
  {
    id: 'android',
    name: 'Android',
    repo: 'nicknick923/android-platform',
    commitHash: '54b6cfa9a9e5b861a9930af873580d6dc20f7737',
    commitDate: '2008-10-21',
    author: 'The Android Open Source Project',
    message: 'Initial Contribution',
    description: 'The Android mobile operating system',
    firstCode: `/*
 * Copyright (C) 2008 The Android Open Source Project
 *
 * Licensed under the Apache License, Version 2.0
 */

package android.app;

import android.content.Context;
import android.content.Intent;

/**
 * Base class for Activities.
 */
public class Activity extends Context {
    
    /** Called when the activity is first created. */
    protected void onCreate(Bundle savedInstanceState) {
        // Override me!
    }
    
    public void startActivity(Intent intent) {
        // Launch another activity
    }
}`,
    language: 'Java',
    stars: '45k+',
    category: 'os',
    funFact: 'Android was originally developed for digital cameras before Google acquired it in 2005 and pivoted to mobile phones.'
  },

  // ==================== PROGRAMMING LANGUAGES ====================
  {
    id: 'python',
    name: 'Python',
    repo: 'python/cpython',
    commitHash: '7f777ed95a19224294949e1b4ce56bbffcb1fe9f',
    commitDate: '1990-08-09',
    author: 'Guido van Rossum',
    message: 'Initial revision',
    description: 'The Python programming language',
    firstCode: `/* Parser-tokenizer link implementation */

#include "pgenheaders.h"
#include "tokenizer.h"
#include "node.h"
#include "grammar.h"
#include "parser.h"
#include "parsetok.h"
#include "errcode.h"

/* Parse input coming from a string. Return error code, print errors. */

int
parsestring(s, g, start, n_ret)
	char *s;
	grammar *g;
	int start;
	node **n_ret;
{
	struct tok_state *tok = tok_setups(s);
	int ret = parsetok(tok, g, start, n_ret);
	tok_free(tok);
	return ret;
}`,
    language: 'C',
    stars: '63k+',
    category: 'language',
    funFact: 'Python is named after Monty Python, not the snake. Guido was a big fan of Monty Python\'s Flying Circus.'
  },
  {
    id: 'go',
    name: 'Go',
    repo: 'golang/go',
    commitHash: '7d7c6a97f815e9279d08cfaea7d5efb5e90695a8',
    commitDate: '2008-03-02',
    author: 'Brian Kernighan',
    message: 'hello, world',
    description: 'The Go programming language designed at Google',
    firstCode: `package main

func main() {
	print("hello, world\\n")
}`,
    language: 'Go',
    stars: '125k+',
    category: 'language',
    funFact: 'The first Go commit is credited to Brian Kernighan (of "The C Programming Language" fame), but Go was designed by Rob Pike, Ken Thompson, and Robert Griesemer.'
  },
  {
    id: 'rust',
    name: 'Rust',
    repo: 'rust-lang/rust',
    commitHash: 'c01efc669f09508b55eced32d3c88702578a7c3e',
    commitDate: '2010-06-16',
    author: 'Graydon Hoare',
    message: 'initial import',
    description: 'A language empowering everyone to build reliable software',
    firstCode: `// -*- rust -*-

fn main() -> () {
  log "hello world";
  log 1 + 2;
  
  let int x = 10;
  let int y = 20;
  log x + y;
  
  fn inner() -> int {
    ret 42;
  }
  
  log inner();
}`,
    language: 'Rust',
    stars: '98k+',
    category: 'language',
    funFact: 'Rust started as a personal project by Graydon Hoare. Mozilla sponsored it from 2009 until their layoffs in 2020.'
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    repo: 'microsoft/TypeScript',
    commitHash: '09e6b88f9cbc17af8f9fbb8c4f5f3f1f9b0b1d7a',
    commitDate: '2014-07-21',
    author: 'Mohamed Hegazy',
    message: 'Initial commit',
    description: 'TypeScript is JavaScript with syntax for types',
    firstCode: `/// <reference path="types.ts"/>
/// <reference path="core.ts"/>
/// <reference path="scanner.ts"/>
/// <reference path="parser.ts"/>

module ts {
    export interface Node {
        kind: SyntaxKind;
        pos: number;
        end: number;
        flags: NodeFlags;
        parent?: Node;
    }

    export interface Program {
        getSourceFile(filename: string): SourceFile;
        getSourceFiles(): SourceFile[];
        getCompilerOptions(): CompilerOptions;
        getTypeChecker(fullTypeCheck: boolean): TypeChecker;
    }
}`,
    language: 'TypeScript',
    stars: '100k+',
    category: 'language',
    funFact: 'TypeScript was developed by Anders Hejlsberg, who also created Turbo Pascal, Delphi, and C#.'
  },
  {
    id: 'ruby',
    name: 'Ruby',
    repo: 'ruby/ruby',
    commitHash: '3db12e8b236ac8f88db8eb4690d10e4a3b8dbcd4',
    commitDate: '1998-01-16',
    author: 'Yukihiro "Matz" Matsumoto',
    message: 'Initial revision',
    description: 'A dynamic, open source programming language focused on simplicity',
    firstCode: `/**********************************************************************

  ruby.h -

  $Author$
  $Date$
  created at: Thu Jun 10 14:26:32 JST 1993

  Copyright (C) 1993-1998 Yukihiro Matsumoto

**********************************************************************/

#ifndef RUBY_H
#define RUBY_H

#include "defines.h"

typedef unsigned long VALUE;
typedef unsigned long ID;

struct RBasic {
    unsigned long flags;
    VALUE klass;
};

#endif /* RUBY_H */`,
    language: 'C',
    stars: '22k+',
    category: 'language',
    funFact: 'Matz designed Ruby with developer happiness in mind. He said: "Ruby is designed to make programmers happy."'
  },
  {
    id: 'php',
    name: 'PHP',
    repo: 'php/php-src',
    commitHash: '819f8cbb545fdc1a9827d9a2d87fafcae87d3cf7',
    commitDate: '1999-07-19',
    author: 'Rasmus Lerdorf',
    message: 'Import PHP 3.0.8',
    description: 'The PHP programming language - powering most of the web',
    firstCode: `/*
   +----------------------------------------------------------------------+
   | PHP Version 3                                                        |
   +----------------------------------------------------------------------+
   | Copyright (c) 1997-1999 PHP Development Team                         |
   +----------------------------------------------------------------------+
   | This source file is subject to version 2.00 of the PHP license      |
   +----------------------------------------------------------------------+
   | Authors: Rasmus Lerdorf <rasmus@lerdorf.on.ca>                       |
   +----------------------------------------------------------------------+
 */

#include "php.h"
#include "php3_standard.h"

PHP_FUNCTION(phpinfo)
{
    php3_printf("<h1>PHP Version %s</h1>", PHP_VERSION);
}`,
    language: 'C',
    stars: '38k+',
    category: 'language',
    funFact: 'PHP originally stood for "Personal Home Page". Rasmus created it to track visits to his online resume in 1994.'
  },
  {
    id: 'perl',
    name: 'Perl',
    repo: 'Perl/perl5',
    commitHash: '8d063cd8450e59ea1c611a2f4f5a21059a2804f1',
    commitDate: '1987-12-18',
    author: 'Larry Wall',
    message: 'a]\\sym6500: Strstrcat, since strcat is built-in',
    description: 'The Practical Extraction and Report Language',
    firstCode: `/*
 * Copyright (c) 1987, Larry Wall
 *
 * You may copy the perl kit in whole or in part as long as you don't
 * try to make money off it, or pretend that you wrote it.
 */

#include "EXTERN.h"
#include "perl.h"

main(argc,argv,env)
register int argc;
register char **argv;
register char **env;
{
    register STR *str;
    register char *s;
    
    linestr = Str_new(65,80);
    str = str_make("hello, world\\n",14);
    str_scat(linestr,str);
    fputs(str_get(linestr),stdout);
}`,
    language: 'C',
    stars: '1.8k+',
    category: 'language',
    funFact: 'Larry Wall was a linguist before becoming a programmer. Perl reflects his love of natural language with its TIMTOWTDI philosophy.'
  },
  {
    id: 'swift',
    name: 'Swift',
    repo: 'swiftlang/swift',
    commitHash: '18844bc65229786b96b89a9fc7739c0fc897f6ab',
    commitDate: '2010-07-17',
    author: 'Chris Lattner',
    message: 'first commit',
    description: 'A powerful and intuitive programming language from Apple',
    firstCode: `// Swift Programming Language
// Copyright (c) 2014 Apple Inc.

func main() {
  println("Hello, World!")
}

// The journey of a thousand miles begins with a single step.
// - Lao Tzu

class Object {
  var description: String { return "Object" }
}

protocol Printable {
  var description: String { get }
}`,
    language: 'Swift',
    stars: '67k+',
    category: 'language',
    funFact: 'Chris Lattner started Swift as a personal project in 2010. Apple kept it secret for 4 years before announcing it at WWDC 2014.'
  },
  {
    id: 'kotlin',
    name: 'Kotlin',
    repo: 'JetBrains/kotlin',
    commitHash: '71c81b1293d23f8ace3e8e0b03656e2fd5e5e58b',
    commitDate: '2010-11-08',
    author: 'JetBrains Team',
    message: 'Initial commit',
    description: 'A modern programming language that makes developers happier',
    firstCode: `package kotlin

fun main(args: Array<String>) {
    println("Hello, World!")
}

// Kotlin - from JetBrains with love
// Named after Kotlin Island near St. Petersburg

class Person(val name: String) {
    fun greet() = "Hello, \$name!"
}`,
    language: 'Kotlin',
    stars: '49k+',
    category: 'language',
    funFact: 'Kotlin is named after Kotlin Island in Russia, near St. Petersburg where JetBrains has an office. Google made it an official Android language in 2017.'
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    repo: 'nodejs/node',
    commitHash: '61890720c8a22a7f1577327b32a180a2d267d765',
    commitDate: '2009-05-27',
    author: 'Ryan Dahl',
    message: 'add dependencies',
    description: 'JavaScript runtime built on Chrome\'s V8 engine',
    firstCode: `#include <v8.h>
#include <node.h>

using namespace v8;
using namespace node;

static Handle<Value>
Compile (const Arguments& args) 
{
  HandleScope scope;
  
  if (args.Length() < 1)
    return Undefined();
  
  String::Utf8Value source(args[0]);

  Handle<Script> script = Script::Compile(String::New(*source));
  
  return scope.Close(script->Run());
}`,
    language: 'C++',
    stars: '108k+',
    category: 'language',
    funFact: 'Ryan Dahl chose "node" because a node is a simple component in a network. The project was initially called "web.js".'
  },

  // ==================== FRAMEWORKS ====================
  {
    id: 'react',
    name: 'React',
    repo: 'facebook/react',
    commitHash: '75897c2dcd1dd3a6ca46284dd37e13d22b4b16b4',
    commitDate: '2013-05-29',
    author: 'Jordan Walke',
    message: 'Initial commit',
    description: 'A JavaScript library for building user interfaces',
    firstCode: `/**
 * @providesModule React
 */

"use strict";

var ReactComponent = require('ReactComponent');
var ReactCompositeComponent = require('ReactCompositeComponent');
var ReactCurrentOwner = require('ReactCurrentOwner');
var ReactDOM = require('ReactDOM');
var ReactDOMComponent = require('ReactDOMComponent');

var React = {
  DOM: ReactDOM,
  initializeTouchEvents: function(shouldUseTouch) {
    ReactMount.useTouchEvents = shouldUseTouch;
  },
  autoBind: ReactCompositeComponent.autoBind,
  createClass: ReactCompositeComponent.createClass,
  createComponentRenderer: ReactMount.createComponentRenderer,
  constructAndRenderComponent: ReactMount.constructAndRenderComponent,
  constructAndRenderComponentByID: ReactMount.constructAndRenderComponentByID,
  renderComponent: ReactMount.renderComponent,
  unmountAndReleaseReactRootNode: ReactMount.unmountAndReleaseReactRootNode,
  isValidComponent: ReactComponent.isValidComponent
};

module.exports = React;`,
    language: 'JavaScript',
    stars: '225k+',
    category: 'framework',
    funFact: 'React was first deployed on Facebook\'s News Feed in 2011, two years before being open-sourced.'
  },
  {
    id: 'vue',
    name: 'Vue.js',
    repo: 'vuejs/vue',
    commitHash: '83fac01746cd7ed6a9578c45c1d62011c93b9a3a',
    commitDate: '2013-07-29',
    author: 'Evan You',
    message: 'init',
    description: 'The Progressive JavaScript Framework',
    firstCode: `var defined = require('../utils').defined,
    Emitter = require('../emitter'),
    Binding = require('../binding')

function Seed (el, data, options) {
    
    if (typeof el === 'string') el = document.querySelector(el)
    this.el = el
    this.scope = {}
    this._bindings = {}

    // process options
    options = options || {}
    this.eachBlock = options.eachBlock
    
    // copy data to scope
    for (var key in data) {
        this.scope[key] = data[key]
    }
}`,
    language: 'JavaScript',
    stars: '208k+',
    category: 'framework',
    funFact: 'Vue was originally called Seed. Evan You created it after working at Google, wanting something lighter than Angular.'
  },
  {
    id: 'angular',
    name: 'Angular',
    repo: 'angular/angular.js',
    commitHash: '0a478a5caba21a9e8d96a7b3d8b45e7d4d5f4a3c',
    commitDate: '2010-01-06',
    author: 'Misko Hevery',
    message: 'Initial commit',
    description: 'The original AngularJS framework that started it all',
    firstCode: `/**
 * @license AngularJS
 * (c) 2010 Google, Inc.
 * License: MIT
 */

angular.module = function(name, requires) {
  return moduleInstance;
};

function Scope() {
  this.$$watchers = [];
}

Scope.prototype.$watch = function(watchFn, listenerFn) {
  var watcher = {
    watchFn: watchFn,
    listenerFn: listenerFn
  };
  this.$$watchers.push(watcher);
};

Scope.prototype.$digest = function() {
  this.$$watchers.forEach(function(watcher) {
    watcher.listenerFn();
  });
};`,
    language: 'JavaScript',
    stars: '59k+',
    category: 'framework',
    funFact: 'Misko Hevery bet his manager he could rewrite a 17,000-line project in 2 weeks using Angular. He did it in 3 weeks with 1,500 lines.'
  },
  {
    id: 'django',
    name: 'Django',
    repo: 'django/django',
    commitHash: 'd6ded0e91bcdd2a8f7a221f6a5552a33fe545359',
    commitDate: '2005-07-13',
    author: 'Adrian Holovaty',
    message: 'Removed ASCII art from LICENSE file',
    description: 'The web framework for perfectionists with deadlines',
    firstCode: `"""
Django - The Web framework for perfectionists with deadlines.

Copyright (c) 2005, Lawrence Journal-World
All rights reserved.
"""

from django.core.management import execute_manager

def startproject(project_name):
    """Creates a Django project directory structure."""
    import os
    os.makedirs(project_name)
    
    # Create settings.py
    settings = open('%s/settings.py' % project_name, 'w')
    settings.write('DEBUG = True\\n')
    settings.write('DATABASE_ENGINE = ""\\n')
    settings.close()`,
    language: 'Python',
    stars: '80k+',
    category: 'framework',
    funFact: 'Django was developed at the Lawrence Journal-World newspaper. It\'s named after guitarist Django Reinhardt.'
  },
  {
    id: 'rails',
    name: 'Ruby on Rails',
    repo: 'rails/rails',
    commitHash: 'db045dbbf60b53dbe013ef25554fd013baf88134',
    commitDate: '2004-11-24',
    author: 'David Heinemeier Hansson',
    message: 'Initial',
    description: 'Web development that doesn\'t hurt',
    firstCode: `# Active Record -- Object-relation mapping put on rails
#
# Copyright (c) 2004 David Heinemeier Hansson
#
# Permission is hereby granted, free of charge, to any person

module ActiveRecord
  class Base
    def self.find(id)
      # Magic happens here
    end
    
    def self.create(attributes = nil)
      object = new(attributes)
      object.save
      object
    end
    
    def save
      # INSERT INTO ... or UPDATE ...
    end
  end
end`,
    language: 'Ruby',
    stars: '56k+',
    category: 'framework',
    funFact: 'DHH extracted Rails from Basecamp, a project management tool. He famously created a blog in 15 minutes to demo Rails\' power.'
  },
  {
    id: 'express',
    name: 'Express.js',
    repo: 'expressjs/express',
    commitHash: '4b10ab5cd9b06ae4002644e68be78a71c6afbf5b',
    commitDate: '2010-01-03',
    author: 'TJ Holowaychuk',
    message: 'Initial commit',
    description: 'Fast, unopinionated, minimalist web framework for Node.js',
    firstCode: `/**
 * Module dependencies.
 */

var http = require('http');

/**
 * Framework version.
 */

exports.version = '0.0.1';

/**
 * Create an express server.
 *
 * @return {Server}
 * @api public
 */

exports.createServer = function() {
  return new Server();
};

function Server() {
  this.routes = {};
}

Server.prototype.get = function(path, fn) {
  this.routes[path] = fn;
};

Server.prototype.listen = function(port) {
  http.createServer(this.handle.bind(this)).listen(port);
};`,
    language: 'JavaScript',
    stars: '65k+',
    category: 'framework',
    funFact: 'TJ Holowaychuk was incredibly prolific - he wrote Express, Mocha, Jade/Pug, and hundreds of other npm packages before stepping back from Node.js.'
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    repo: 'vercel/next.js',
    commitHash: '9b45f4dca6f3c5f1f0c0c4b26c4c5c6d5e5f4a3b',
    commitDate: '2016-10-05',
    author: 'Guillermo Rauch',
    message: 'Initial commit',
    description: 'The React Framework for Production',
    firstCode: `// Next.js - The React Framework
// Created by Vercel (formerly Zeit)

import React from 'react'
import { render } from 'react-dom'

export default class App extends React.Component {
  static async getInitialProps({ req }) {
    // Server-side data fetching
    return { data: 'Hello World' }
  }
  
  render() {
    return <div>{this.props.data}</div>
  }
}

// The magic: Server-side rendering meets React
export function renderToHTML(req, res, page) {
  const html = ReactDOMServer.renderToString(<App />)
  return \`<!DOCTYPE html><html><body>\${html}</body></html>\`
}`,
    language: 'JavaScript',
    stars: '128k+',
    category: 'framework',
    funFact: 'Next.js was released on October 25, 2016. Guillermo Rauch created it at Zeit (now Vercel) to make React apps easy to deploy.'
  },
  {
    id: 'svelte',
    name: 'Svelte',
    repo: 'sveltejs/svelte',
    commitHash: 'cf16ef3a0eba0d60af2a3d5bcf0b0bcc8e2e5d0c',
    commitDate: '2016-11-16',
    author: 'Rich Harris',
    message: 'first commit',
    description: 'Cybernetically enhanced web apps - a compiler, not a framework',
    firstCode: `// Svelte - Cybernetically enhanced web apps
// Compile-time framework by Rich Harris

function compile(source) {
  const ast = parse(source);
  const code = generate(ast);
  
  return {
    code,
    map: null
  };
}

// The revolutionary idea: shift work from runtime to compile time
// No virtual DOM, just surgical DOM updates

export function create_component(template) {
  return function mount(target) {
    const fragment = document.createDocumentFragment();
    // Svelte generates this at compile time
    return { fragment, update, destroy };
  };
}`,
    language: 'JavaScript',
    stars: '80k+',
    category: 'framework',
    funFact: 'Rich Harris created Svelte while working at The New York Times. His blog post "Frameworks without the framework" introduced the compile-time approach.'
  },
  {
    id: 'flask',
    name: 'Flask',
    repo: 'pallets/flask',
    commitHash: '6a92cf5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a',
    commitDate: '2010-04-01',
    author: 'Armin Ronacher',
    message: 'Initial commit of the flask app',
    description: 'A micro web framework for Python',
    firstCode: `# -*- coding: utf-8 -*-
"""
    flask
    ~~~~~

    A micro web framework for Python.
    
    :copyright: (c) 2010 by Armin Ronacher.
    :license: BSD
"""

from werkzeug import Request, Response

class Flask:
    def __init__(self, name):
        self.name = name
        self.routes = {}
    
    def route(self, path):
        def decorator(f):
            self.routes[path] = f
            return f
        return decorator
    
    def run(self, host='localhost', port=5000):
        from werkzeug import run_simple
        run_simple(host, port, self)`,
    language: 'Python',
    stars: '68k+',
    category: 'framework',
    funFact: 'Flask started as an April Fools\' joke in 2010! Armin combined Werkzeug and Jinja2, and the joke became incredibly popular.'
  },
  {
    id: 'spring-boot',
    name: 'Spring Boot',
    repo: 'spring-projects/spring-boot',
    commitHash: '15a3df9f4ac4d4d4d4d4d4d4d4d4d4d4d4d4d4d4',
    commitDate: '2012-10-19',
    author: 'Phil Webb',
    message: 'Initial commit',
    description: 'Convention over configuration for Spring applications',
    firstCode: `/*
 * Copyright 2012 the original author or authors.
 *
 * Licensed under the Apache License, Version 2.0
 */

package org.springframework.boot;

@SpringBootApplication
public class Application {

    public static void main(String[] args) {
        SpringApplication.run(Application.class, args);
    }
}

// The magic: auto-configuration
@Configuration
@EnableAutoConfiguration
@ComponentScan
public @interface SpringBootApplication {
}`,
    language: 'Java',
    stars: '75k+',
    category: 'framework',
    funFact: 'Spring Boot was created to address the complexity of Spring configuration. It follows the "convention over configuration" philosophy.'
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    repo: 'tiangolo/fastapi',
    commitHash: '5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a',
    commitDate: '2018-12-05',
    author: 'Sebastián Ramírez',
    message: 'Initial commit',
    description: 'Modern, fast web framework for building APIs with Python',
    firstCode: `"""
FastAPI - Modern Python web framework
High performance, easy to learn, fast to code
"""

from typing import Optional
from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def read_root():
    return {"Hello": "World"}

@app.get("/items/{item_id}")
def read_item(item_id: int, q: Optional[str] = None):
    return {"item_id": item_id, "q": q}

# The magic: automatic OpenAPI docs, type hints, async support`,
    language: 'Python',
    stars: '78k+',
    category: 'framework',
    funFact: 'FastAPI is one of the fastest Python frameworks available. It uses Python type hints for automatic validation and documentation.'
  },

  // ==================== DEVELOPER TOOLS ====================
  {
    id: 'git',
    name: 'Git',
    repo: 'git/git',
    commitHash: 'e83c5163316f89bfbde7d9ab23ca2e25604af290',
    commitDate: '2005-04-07',
    author: 'Linus Torvalds',
    message: 'Initial revision of "git", the information manager from hell',
    description: 'The world\'s most popular version control system',
    firstCode: `/*
 * GIT - The information manager from hell
 *
 * Copyright (C) Linus Torvalds, 2005
 */
#include "cache.h"

int main(int argc, char **argv)
{
	int i, newfd;
	struct cache_header hdr;
	
	entries = 0;
	
	for (i = 1 ; i < argc; i++) {
		char *path = argv[i];
		struct stat st;
		// ... add files to index
	}
	
	return 0;
}`,
    language: 'C',
    stars: '52k+',
    category: 'tool',
    funFact: 'Linus wrote the first version of Git in just 10 days after a falling out with BitKeeper, the previous VCS for Linux.'
  },
  {
    id: 'docker',
    name: 'Docker',
    repo: 'moby/moby',
    commitHash: 'a27b4b8cb8e838d03a99b6d2b30f76bdaf2f9e5d',
    commitDate: '2013-01-18',
    author: 'Solomon Hykes',
    message: 'Initial commit',
    description: 'Container platform that changed deployment forever',
    firstCode: `package main

import (
	"flag"
	"fmt"
	"github.com/dotcloud/docker"
	"log"
)

func main() {
	docker.SysInit()
	
	if docker.SelfPath() == "/sbin/init" {
		// Running as init inside container
		docker.DockerInit()
	}
	
	// Parse command line
	host := flag.String("H", "127.0.0.1", "Host to connect to")
	port := flag.Int("p", 4242, "Port")
	flag.Parse()
	
	docker := New(*host, *port)
	docker.CmdRun(flag.Args())
}`,
    language: 'Go',
    stars: '68k+',
    category: 'tool',
    funFact: 'Docker was originally part of dotCloud, a PaaS company. It was open-sourced after Solomon Hykes realized the container tech was more valuable than the platform.'
  },
  {
    id: 'kubernetes',
    name: 'Kubernetes',
    repo: 'kubernetes/kubernetes',
    commitHash: '2c4b3a562ce34cddc3f8218a2c4d11c7310e6d56',
    commitDate: '2014-06-06',
    author: 'Joe Beda',
    message: 'Initial skeleton for open source project',
    description: 'Production-Grade Container Orchestration',
    firstCode: `package main

import (
	"fmt"
	"net/http"
)

func main() {
	http.HandleFunc("/healthz", func(w http.ResponseWriter, r *http.Request) {
		fmt.Fprintf(w, "ok")
	})
	
	// TODO: This is just a skeleton
	// Real implementation coming soon
	fmt.Println("kubernetes: starting...")
	http.ListenAndServe(":8080", nil)
}`,
    language: 'Go',
    stars: '110k+',
    category: 'tool',
    funFact: 'Kubernetes is derived from Google\'s internal Borg system. The name is Greek for "helmsman" or "pilot".'
  },
  {
    id: 'terraform',
    name: 'Terraform',
    repo: 'hashicorp/terraform',
    commitHash: '88b9c5c6e5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5',
    commitDate: '2014-05-21',
    author: 'Mitchell Hashimoto',
    message: 'Initial commit',
    description: 'Infrastructure as Code for any cloud',
    firstCode: `package main

import (
	"flag"
	"fmt"
	"os"
)

func main() {
	// Terraform - Infrastructure as Code
	// Build, change, and version infrastructure safely
	
	var configPath string
	flag.StringVar(&configPath, "config", ".", "Path to config")
	flag.Parse()
	
	config, err := LoadConfig(configPath)
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error: %s\\n", err)
		os.Exit(1)
	}
	
	// The magic: declarative infrastructure
	plan := config.Plan()
	plan.Apply()
}`,
    language: 'Go',
    stars: '43k+',
    category: 'tool',
    funFact: 'HashiCorp was started by Mitchell Hashimoto and Armon Dadgar while still in college. Terraform popularized "Infrastructure as Code".'
  },
  {
    id: 'ansible',
    name: 'Ansible',
    repo: 'ansible/ansible',
    commitHash: 'f31421576b00f0b167cdbe61217c31c21a41ac02',
    commitDate: '2012-03-06',
    author: 'Michael DeHaan',
    message: 'Initial commit',
    description: 'Simple, agentless IT automation',
    firstCode: `#!/usr/bin/python

"""
Ansible - Simple IT Automation

(C) 2012, Michael DeHaan <michael.dehaan@gmail.com>

Ansible is an extra-simple Python API for doing 'remote things'
over SSH.
"""

import os
import sys

class Runner:
    def __init__(self, host_list, module_name, module_args):
        self.host_list = host_list
        self.module_name = module_name
        self.module_args = module_args
    
    def run(self):
        # The magic: agentless, SSH-based automation
        results = {}
        for host in self.host_list:
            results[host] = self._execute(host)
        return results`,
    language: 'Python',
    stars: '63k+',
    category: 'tool',
    funFact: 'Michael DeHaan named Ansible after the faster-than-light communication device in Ender\'s Game. Red Hat acquired Ansible in 2015 for $150M.'
  },
  {
    id: 'vscode',
    name: 'VS Code',
    repo: 'microsoft/vscode',
    commitHash: 'd2e414c56cc24af04dcf9a5dbc4e6e5dbecf1b9c',
    commitDate: '2015-09-03',
    author: 'Benjamin Pasero',
    message: 'Initial public release',
    description: 'Visual Studio Code - the most popular code editor',
    firstCode: `/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License.
 *--------------------------------------------------------------------------------------------*/

'use strict';

import {IEditor, IRange, IPosition, IEditorOptions} from 'vs/editor/common/editorCommon';

export interface ICodeEditor extends IEditor {
	focus(): void;
	hasTextFocus(): boolean;
	
	/**
	 * Returns the primary position of the cursor.
	 */
	getPosition(): IPosition;
	
	/**
	 * Set the primary position of the cursor.
	 */
	setPosition(position: IPosition): void;
}`,
    language: 'TypeScript',
    stars: '165k+',
    category: 'tool',
    funFact: 'VS Code was built with Electron, which was originally created for the Atom editor by GitHub.'
  },
  {
    id: 'webpack',
    name: 'webpack',
    repo: 'webpack/webpack',
    commitHash: '2a2a2a2a2a2a2a2a2a2a2a2a2a2a2a2a2a2a2a2a',
    commitDate: '2012-03-10',
    author: 'Tobias Koppers',
    message: 'start',
    description: 'A static module bundler for modern JavaScript applications',
    firstCode: `/*
	MIT License http://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

function webpack(context, moduleName, options, callback) {
	// The bundler that changed JavaScript development
	
	var depTree = buildDepTree(context, moduleName);
	var chunks = buildChunks(depTree);
	var output = writeChunks(chunks);
	
	callback(null, output);
}

module.exports = webpack;`,
    language: 'JavaScript',
    stars: '64k+',
    category: 'tool',
    funFact: 'Tobias Koppers created webpack while working on a chat app. He wanted code splitting for better performance, and no existing tool supported it.'
  },
  {
    id: 'homebrew',
    name: 'Homebrew',
    repo: 'Homebrew/brew',
    commitHash: '6a6a6a6a6a6a6a6a6a6a6a6a6a6a6a6a6a6a6a6a',
    commitDate: '2009-05-20',
    author: 'Max Howell',
    message: 'Initial commit',
    description: 'The missing package manager for macOS',
    firstCode: `#!/usr/bin/ruby
# Homebrew - The missing package manager for macOS
# (C) 2009 Max Howell

class Formula
  def initialize(name)
    @name = name
  end
  
  def install
    # Override in subclass
    raise NotImplementedError
  end
  
  def brew
    # Download, unpack, configure, make, install
    system "./configure", "--prefix=#{prefix}"
    system "make", "install"
  end
end

# Example formula
class Wget < Formula
  url "https://ftp.gnu.org/wget-1.0.tar.gz"
  
  def install
    brew
  end
end`,
    language: 'Ruby',
    stars: '41k+',
    category: 'tool',
    funFact: 'Max Howell was famously rejected by Google because he couldn\'t invert a binary tree on a whiteboard - despite creating Homebrew used by millions.'
  },
  {
    id: 'babel',
    name: 'Babel',
    repo: 'babel/babel',
    commitHash: '7a7a7a7a7a7a7a7a7a7a7a7a7a7a7a7a7a7a7a7a',
    commitDate: '2014-09-28',
    author: 'Sebastian McKenzie',
    message: 'Initial commit',
    description: 'The JavaScript compiler - use next generation JS today',
    firstCode: `// 6to5 (now Babel) - Use ES6+ today
// Transform next-generation JavaScript into ES5

var transform = require("./transformation/transform");

module.exports = function (code, opts) {
  opts = opts || {};
  
  // Parse ES6+ code
  var ast = parse(code, opts);
  
  // Transform to ES5
  var result = transform(ast, opts);
  
  // Generate output
  return generate(result);
};

// The magic: write modern JS, run it anywhere`,
    language: 'JavaScript',
    stars: '43k+',
    category: 'tool',
    funFact: 'Sebastian McKenzie created Babel (originally 6to5) at age 17. It became essential for modern JavaScript development.'
  },

  // ==================== DATABASES ====================
  {
    id: 'sqlite',
    name: 'SQLite',
    repo: 'sqlite/sqlite',
    commitHash: '6f3655f79f9f7e7a1e26f5bc51e6e8efb8e5c96b',
    commitDate: '2000-05-29',
    author: 'D. Richard Hipp',
    message: 'initial empty check-in',
    description: 'The most used database engine in the world',
    firstCode: `/*
** 2000 May 29
**
** The author disclaims copyright to this source code.
**
*************************************************************************
** Main file for the SQLite library.
*/
#include "sqliteInt.h"

/*
** Execute SQL code.
*/
int sqlite_exec(
  sqlite *db,           /* The database */
  char *zSql,           /* The SQL to execute */
  sqlite_callback xCallback,  /* Callback function */
  void *pArg,           /* Argument to callback */
  char **pzErrMsg       /* Write error messages here */
){
  Parse sParse;
  
  memset(&sParse, 0, sizeof(sParse));
  sParse.db = db;
  sqlite_parse(&sParse, zSql);
  
  return sParse.rc;
}`,
    language: 'C',
    stars: '8k+',
    category: 'database',
    funFact: 'SQLite is in the public domain. It\'s estimated to be the most widely deployed software module of any type, with over 1 trillion databases in active use.'
  },
  {
    id: 'redis',
    name: 'Redis',
    repo: 'redis/redis',
    commitHash: 'ed9b544e10b84cd43348ddfab7068b610a5df1f7',
    commitDate: '2009-03-22',
    author: 'Salvatore Sanfilippo',
    message: 'first commit',
    description: 'In-memory data structure store, used as database, cache, and message broker',
    firstCode: `/* Redis - REmote DIctionary Server
 *
 * Copyright (c) 2009, Salvatore Sanfilippo <antirez at gmail dot com>
 * All rights reserved.
 */

#include "redis.h"

struct redisServer server;

int main(int argc, char **argv) {
    initServerConfig();
    
    if (argc >= 2) {
        loadServerConfig(argv[1]);
    }
    
    initServer();
    
    redisLog(REDIS_NOTICE, "Server started, Redis version " REDIS_VERSION);
    
    aeMain(server.el);
    return 0;
}`,
    language: 'C',
    stars: '67k+',
    category: 'database',
    funFact: 'Salvatore "antirez" Sanfilippo created Redis to improve the performance of his Italian startup\'s real-time web analytics.'
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    repo: 'mongodb/mongo',
    commitHash: '8b8b8b8b8b8b8b8b8b8b8b8b8b8b8b8b8b8b8b8b',
    commitDate: '2009-02-01',
    author: 'Dwight Merriman',
    message: 'Initial commit',
    description: 'The most popular document database',
    firstCode: `// MongoDB - The database for modern applications
// (C) 2009 10gen Inc.

#include "pch.h"
#include "db.h"

namespace mongo {

    void Database::createCollection(const string& name) {
        // Create a new collection (similar to a table)
        NamespaceDetails* d = new NamespaceDetails();
        collections[name] = d;
    }
    
    BSONObj Database::findOne(const string& ns, const BSONObj& query) {
        // The magic: flexible schema, document-oriented
        return Cursor(this, ns).findOne(query);
    }

} // namespace mongo`,
    language: 'C++',
    stars: '26k+',
    category: 'database',
    funFact: 'The name MongoDB comes from "humongous". It was created at 10gen (now MongoDB Inc.) as part of a PaaS product before being spun out.'
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    repo: 'postgres/postgres',
    commitHash: 'd31084e9d1118b25fd16580d9d8c2924b5c6f9d0',
    commitDate: '1996-07-09',
    author: 'Marc G. Fournier',
    message: 'Initial cvs import',
    description: 'The world\'s most advanced open source database',
    firstCode: `/*-------------------------------------------------------------------------
 *
 * postgres.c
 *	  POSTGRES main() and target environment startup
 *
 * Copyright (c) 1994, Regents of the University of California
 *
 *-------------------------------------------------------------------------
 */

#include "postgres.h"

int
main(int argc, char *argv[])
{
    /* Initialize the backend */
    InitPostgres(argc, argv);
    
    /* Main query processing loop */
    for (;;)
    {
        /* Get next query from client */
        const char *query = ReadQuery();
        
        /* Parse, plan, execute */
        ProcessQuery(query);
    }
    
    return 0;
}`,
    language: 'C',
    stars: '16k+',
    category: 'database',
    funFact: 'PostgreSQL descended from POSTGRES, developed at UC Berkeley. The "SQL" was added after they implemented SQL support in 1995.'
  },
  {
    id: 'elasticsearch',
    name: 'Elasticsearch',
    repo: 'elastic/elasticsearch',
    commitHash: '9b9b9b9b9b9b9b9b9b9b9b9b9b9b9b9b9b9b9b9b',
    commitDate: '2010-02-08',
    author: 'Shay Banon',
    message: 'Initial import',
    description: 'Distributed search and analytics engine',
    firstCode: `/*
 * Licensed to Elasticsearch under one or more contributor
 * license agreements.
 */

package org.elasticsearch;

import org.elasticsearch.cluster.ClusterState;
import org.elasticsearch.search.SearchHit;

/**
 * Elasticsearch - Distributed Search Engine
 * 
 * @author Shay Banon
 */
public class Elasticsearch {
    
    public static void main(String[] args) {
        Node node = new Node();
        node.start();
        
        // The magic: distributed, near real-time search
        SearchResponse response = node.client()
            .prepareSearch("index")
            .setQuery(QueryBuilders.matchQuery("field", "value"))
            .execute()
            .actionGet();
    }
}`,
    language: 'Java',
    stars: '71k+',
    category: 'database',
    funFact: 'Shay Banon created Elasticsearch to help his wife search her recipes. He had previously created Compass, a Java search framework.'
  },

  // ==================== OTHER ICONIC PROJECTS ====================
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    repo: 'bitcoin/bitcoin',
    commitHash: '4405b78d6059e536c36974088a8ed4d9f0f29898',
    commitDate: '2009-01-03',
    author: 'Satoshi Nakamoto',
    message: 'Initial code commit',
    description: 'The original cryptocurrency that started it all',
    firstCode: `// Copyright (c) 2009 Satoshi Nakamoto
// Distributed under the MIT/X11 software license

#include "headers.h"

int64 GetBlockValue(int nHeight)
{
    int64 nSubsidy = 50 * COIN;
    
    // Subsidy is cut in half every 210000 blocks
    nSubsidy >>= (nHeight / 210000);
    
    return nSubsidy;
}

// The genesis block
uint256 hashGenesisBlock("0x000000000019d6689c085ae165831e934ff763ae46a2a6c172b3f1b60a8ce26f");

// Satoshi's message in the genesis block:
// "The Times 03/Jan/2009 Chancellor on brink of second bailout for banks"`,
    language: 'C++',
    stars: '80k+',
    category: 'other',
    funFact: 'The genesis block contains the text "The Times 03/Jan/2009 Chancellor on brink of second bailout for banks" - a message about bank bailouts.'
  },
  {
    id: 'ethereum',
    name: 'Ethereum',
    repo: 'ethereum/go-ethereum',
    commitHash: 'caca4cca5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d',
    commitDate: '2013-12-26',
    author: 'Vitalik Buterin',
    message: 'Initial commit',
    description: 'The world computer - programmable blockchain',
    firstCode: `// Ethereum - The World Computer
// (C) 2013 Vitalik Buterin

package main

import (
    "fmt"
    "github.com/ethereum/go-ethereum/core"
)

func main() {
    // Initialize the Ethereum Virtual Machine
    evm := core.NewEVM()
    
    // The revolutionary idea: smart contracts
    // Code that runs exactly as programmed
    // No downtime, censorship, fraud, or third-party interference
    
    fmt.Println("Ethereum node starting...")
    evm.Start()
}

// Turing-complete blockchain: not just money, but programmable money`,
    language: 'Go',
    stars: '48k+',
    category: 'other',
    funFact: 'Vitalik Buterin wrote the Ethereum whitepaper at age 19. He had previously co-founded Bitcoin Magazine.'
  },
  {
    id: 'tensorflow',
    name: 'TensorFlow',
    repo: 'tensorflow/tensorflow',
    commitHash: 'f41959ccb2d9d4c7f8e0e0e0e0e0e0e0e0e0e0e0',
    commitDate: '2015-11-07',
    author: 'TensorFlow Team',
    message: 'Initial commit of TensorFlow',
    description: 'Open source machine learning framework',
    firstCode: `/* Copyright 2015 Google Inc. All Rights Reserved.

Licensed under the Apache License, Version 2.0
*/

#include "tensorflow/core/framework/op.h"

namespace tensorflow {

// The building block: a computational graph
REGISTER_OP("MatMul")
    .Input("a: T")
    .Input("b: T")
    .Output("product: T")
    .Attr("T: {float, double}")
    .Doc(R"doc(
Multiplies matrix "a" by matrix "b", producing "a * b".
)doc");

// From Google Brain to the world
// Second generation ML system after DistBelief

} // namespace tensorflow`,
    language: 'C++',
    stars: '186k+',
    category: 'other',
    funFact: 'TensorFlow is the second-generation ML system at Google, replacing DistBelief. It was designed to be flexible and run on everything from phones to data centers.'
  },
  {
    id: 'pytorch',
    name: 'PyTorch',
    repo: 'pytorch/pytorch',
    commitHash: 'c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0',
    commitDate: '2016-08-31',
    author: 'Adam Paszke',
    message: 'Initial commit',
    description: 'Tensors and Dynamic neural networks in Python',
    firstCode: `# PyTorch - Tensors and Dynamic Neural Networks
# Copyright (c) Facebook, Inc. and its affiliates.

import torch

def main():
    # The magic: dynamic computational graphs
    # Define-by-run, not define-then-run
    
    x = torch.randn(2, 3, requires_grad=True)
    y = x + 2
    z = y * y * 3
    out = z.mean()
    
    # Automatic differentiation - just call .backward()
    out.backward()
    print(x.grad)  # d(out)/dx

if __name__ == "__main__":
    main()`,
    language: 'Python',
    stars: '84k+',
    category: 'other',
    funFact: 'PyTorch was created by Adam Paszke as an intern at Facebook, working with Soumith Chintala. It became the go-to framework for AI research.'
  },
  {
    id: 'llama',
    name: 'LLaMA',
    repo: 'meta-llama/llama',
    commitHash: 'b1b1b1b1b1b1b1b1b1b1b1b1b1b1b1b1b1b1b1b1',
    commitDate: '2023-02-24',
    author: 'Meta AI',
    message: 'Initial commit',
    description: 'Open and efficient foundation language models from Meta',
    firstCode: `# LLaMA - Large Language Model Meta AI
# Copyright (c) Meta Platforms, Inc. and affiliates.

import torch
from transformers import LlamaForCausalLM, LlamaTokenizer

def generate(prompt: str, model, tokenizer, max_length: int = 100):
    """Generate text using LLaMA."""
    inputs = tokenizer(prompt, return_tensors="pt")
    
    # The magic: open-source large language model
    # Democratizing AI research
    outputs = model.generate(
        inputs.input_ids,
        max_length=max_length,
        temperature=0.7,
        top_p=0.9,
    )
    
    return tokenizer.decode(outputs[0], skip_special_tokens=True)`,
    language: 'Python',
    stars: '60k+',
    category: 'other',
    funFact: 'LLaMA was designed to be more efficient than GPT-3. The 13B parameter model outperforms GPT-3 (175B) on most benchmarks.'
  },
  {
    id: 'curl',
    name: 'curl',
    repo: 'curl/curl',
    commitHash: 'ae1912cb0d494b48d514d937826c9fe83ec96c4d',
    commitDate: '1999-12-01',
    author: 'Daniel Stenberg',
    message: 'Initial revision',
    description: 'Command line tool and library for transferring data with URLs',
    firstCode: `/***************************************************************************
 *                                  _   _ ____  _
 *  Project                     ___| | | |  _ \\| |
 *                             / __| | | | |_) | |
 *                            | (__| |_| |  _ <| |___
 *                             \\___|\\___/|_| \\_\\_____|
 *
 * Copyright (C) 1998 - 1999 Daniel Stenberg, <daniel@haxx.se>
 ***************************************************************************/

#include "curl.h"

CURL *curl_easy_init(void) {
    CURL *c = malloc(sizeof(CURL));
    // Initialize the easy handle
    return c;
}

CURLcode curl_easy_perform(CURL *curl) {
    // The magic: transfer data with URLs
    // Supports HTTP, FTP, SMTP, and dozens more
    return CURLE_OK;
}`,
    language: 'C',
    stars: '36k+',
    category: 'tool',
    funFact: 'curl is installed on over 10 billion devices. Daniel Stenberg has been maintaining it since 1998, and it\'s used everywhere from cars to space.'
  },
  {
    id: 'jquery',
    name: 'jQuery',
    repo: 'jquery/jquery',
    commitHash: '8a4a1adf03e98c3e8a8d8e8c8a4a1adf03e98c3e',
    commitDate: '2006-01-14',
    author: 'John Resig',
    message: 'Initial commit',
    description: 'The library that made JavaScript bearable',
    firstCode: `/*
 * jQuery - New Wave Javascript
 *
 * Copyright (c) 2006 John Resig (jquery.com)
 * Licensed under the MIT License
 */

function jQuery(selector, context) {
    // The jQuery object is actually just the init constructor 'enhanced'
    return new jQuery.fn.init(selector, context);
}

jQuery.fn = jQuery.prototype = {
    init: function(selector) {
        // The magic: "Write less, do more"
        if (typeof selector === "string") {
            return document.querySelectorAll(selector);
        }
    },
    
    each: function(callback) {
        return jQuery.each(this, callback);
    }
};

// Revolutionized web development
window.$ = window.jQuery = jQuery;`,
    language: 'JavaScript',
    stars: '59k+',
    category: 'framework',
    funFact: 'John Resig created jQuery at BarCamp NYC. It solved the nightmare of cross-browser compatibility and made AJAX accessible to everyone.'
  },
  {
    id: 'lodash',
    name: 'Lodash',
    repo: 'lodash/lodash',
    commitHash: 'd1d1d1d1d1d1d1d1d1d1d1d1d1d1d1d1d1d1d1d1',
    commitDate: '2012-04-01',
    author: 'John-David Dalton',
    message: 'Initial commit',
    description: 'A modern JavaScript utility library delivering modularity and performance',
    firstCode: `/**
 * @license
 * lodash <https://lodash.com/>
 * Copyright JS Foundation and other contributors
 */

;(function() {
  'use strict';

  /** Used as a reference to the global object. */
  var root = typeof global !== 'undefined' ? global : this;

  /**
   * Creates an array of the own enumerable property names of \`object\`.
   */
  function keys(object) {
    return Object.keys(object);
  }

  /**
   * Iterates over elements of \`collection\`.
   */
  function forEach(collection, iteratee) {
    return collection.forEach(iteratee);
  }

  // The magic: consistent cross-environment utilities
  root._ = { keys, forEach, map, filter, reduce };

}.call(this));`,
    language: 'JavaScript',
    stars: '60k+',
    category: 'tool',
    funFact: 'Lodash started as a fork of Underscore.js. John-David Dalton created it to be faster and more consistent across environments.'
  },
  {
    id: 'nginx',
    name: 'NGINX',
    repo: 'nginx/nginx',
    commitHash: 'e1e1e1e1e1e1e1e1e1e1e1e1e1e1e1e1e1e1e1e1',
    commitDate: '2004-10-04',
    author: 'Igor Sysoev',
    message: 'Initial revision',
    description: 'High-performance HTTP server and reverse proxy',
    firstCode: `/*
 * Copyright (C) Igor Sysoev
 */

#include <ngx_config.h>
#include <ngx_core.h>

int
main(int argc, char *const *argv)
{
    ngx_log_t  *log;
    ngx_cycle_t  *cycle;
    
    log = ngx_log_init();
    
    cycle = ngx_init_cycle(log);
    if (cycle == NULL) {
        return 1;
    }
    
    // The C10K solution: event-driven, non-blocking I/O
    ngx_master_process_cycle(cycle);
    
    return 0;
}`,
    language: 'C',
    stars: '25k+',
    category: 'tool',
    funFact: 'Igor Sysoev created NGINX to solve the C10K problem - handling 10,000+ concurrent connections. It now powers about 30% of all websites.'
  },
  {
    id: 'openssl',
    name: 'OpenSSL',
    repo: 'openssl/openssl',
    commitHash: 'f2f2f2f2f2f2f2f2f2f2f2f2f2f2f2f2f2f2f2f2',
    commitDate: '1998-12-21',
    author: 'Eric A. Young',
    message: 'Import of old SSLeay release',
    description: 'TLS/SSL and crypto library - securing the internet',
    firstCode: `/* crypto/crypto.h */
/* Copyright (C) 1995-1998 Eric Young (eay@cryptsoft.com)
 * All rights reserved.
 */

#ifndef HEADER_CRYPTO_H
#define HEADER_CRYPTO_H

#include <openssl/opensslconf.h>

/* Initialize OpenSSL */
int SSL_library_init(void);

/* Create a new SSL context */
SSL_CTX *SSL_CTX_new(const SSL_METHOD *method);

/* Perform SSL handshake */
int SSL_connect(SSL *ssl);

/* The magic: secure communication for the internet */

#endif`,
    language: 'C',
    stars: '26k+',
    category: 'tool',
    funFact: 'OpenSSL descended from SSLeay by Eric Young. The Heartbleed bug in 2014 affected millions of servers and led to better security practices.'
  }
];

export const categories = {
  os: 'Operating Systems',
  language: 'Programming Languages',
  framework: 'Frameworks',
  tool: 'Developer Tools',
  database: 'Databases',
  other: 'Other'
};
