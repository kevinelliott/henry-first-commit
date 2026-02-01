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
