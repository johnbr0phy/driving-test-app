# PCAP Python programmer practice

These 200 original exercises are written for English-speaking Python programmers studying for PCAP-31-04. They use public documentation for Python and software development tools. This independent bank has no affiliation with the Python Institute or OpenEDG.

## Version and practice format

The Python Institute lists 42 questions in 65 minutes and a passing score of 72%. Its assessment includes multiple selections and interactive tasks. Here each practice set has 50 single-answer questions. Allow about 77 minutes at the published pace and use 36 correct as a study target.

The new exam was released on October 31, 2026. Version 31-03 can also be booked until November 30, 2027. This bank covers 31-04 exclusively.

- [Python Institute, PCAP certification](https://pythoninstitute.org/pcap), fetched 2026-12-18.
- [Python Institute, PCAP-31-04 syllabus v1.5 dated November 2, 2026](https://pythoninstitute.org/pcap-exam-syllabus), fetched 2026-12-18.
- [PCAP testing policies](https://pythoninstitute.org/pcap-testing-policies), fetched 2026-12-18.
- [Python Institute, version transition and sunset](https://pythoninstitute.org/pcap-31-03), fetched 2026-12-18.

| Content area | Full exam | Per set | Total |
| --- | ---: | ---: | ---: |
| Imports and packages | 5 | 6 | 24 |
| Handling exceptions | 5 | 6 | 24 |
| Working with text | 4 | 5 | 20 |
| Classes and objects | 12 | 14 | 56 |
| Expressions and file handling | 10 | 12 | 48 |
| Testing and collaboration | 6 | 7 | 28 |

Practice uses proportional rounding. For general programming decisions, the sources below describe modern Python 3. The reference series is Python 3.14. Platform-specific practices apply only to the named tools. All code scenarios and explanations are new. The cited documentation includes material from the Python Software Foundation under the [PSF License](https://docs.python.org/3.14/license.html), the pip project and GitHub Docs under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Supporting authorities

- [GitHub, Inc., GitHub Docs, Prompt engineering for GitHub Copilot, online edition of 18 December 2026, Give examples, input and output](https://docs.github.com/en/copilot/concepts/prompting/prompt-engineering), fetched 2026-12-18. F177, F179, F184, F191, F198, F200.
- [GitHub, Inc., GitHub Docs, Application card: GitHub Copilot Chat, online edition of 18 December 2026, 4. Intended uses, Generating unit test cases, expected values](https://docs.github.com/en/copilot/responsible-use/chat-in-your-ide), fetched 2026-12-18. F178, F185.
- [GitHub, Inc., GitHub Docs, Application card: GitHub Copilot Agents, online edition of 18 December 2026, 7. Limitations, False positives, review comments](https://docs.github.com/en/copilot/responsible-use/code-review), fetched 2026-12-18. F192, F199.
- [GitHub, Inc., GitHub Docs, About Git, online edition of 18 December 2026, GitHub and the command line, Basic Git commands, git add](https://docs.github.com/en/get-started/using-git/about-git), fetched 2026-12-18. F175, F196.
- [GitHub, Inc., GitHub Docs, GitHub flow, online edition of 18 December 2026, Following GitHub flow, Make changes, tip on separate branches](https://docs.github.com/en/get-started/using-github/github-flow), fetched 2026-12-18. F182, F190.
- [GitHub, Inc., GitHub Docs, Pull requests, online edition of 18 December 2026, Draft pull requests, merge and review restrictions](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests), fetched 2026-12-18. F176, F193, F197.
- [GitHub, Inc., GitHub Docs, Pull request reviews, online edition of 18 December 2026, Overview, reviewer access](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews), fetched 2026-12-18. F183.
- [Python Software Foundation, Python 3.14.11 documentation, Python Frequently Asked Questions, Programming FAQ, Programming FAQ, Why are default values shared between objects?](https://docs.python.org/release/3.14.11/faq/programming.html), fetched 2026-12-18. F078, F128.
- [Python Software Foundation, Python 3.14.11 documentation, Topic guides, Unicode guide, release 1.12, Python's Unicode Support, The String Type, decode arguments](https://docs.python.org/release/3.14.11/howto/unicode.html), fetched 2026-12-18. F055, F145.
- [Python Software Foundation, Python 3.14.11 documentation, The Python standard library, Data Types, copy, Shallow and deep copy operations, copy, Interface summary](https://docs.python.org/release/3.14.11/library/copy.html), fetched 2026-12-18. F086, F113.
- [Python Software Foundation, Python 3.14.11 documentation, Python built-ins reference, Built-in Exceptions, Base classes, BaseException.args](https://docs.python.org/release/3.14.11/builtins/exceptions.html), fetched 2026-12-18. F028, F030, F036, F039, F041, F043, F045, F048, F056, F144.
- [Python Software Foundation, Python 3.14.11 documentation, Python built-ins reference, Built-in Functions, chr(codepoint), argument range](https://docs.python.org/release/3.14.11/builtins/functions.html), fetched 2026-12-18. F049, F077, F079, F083, F084, F087, F089, F091, F094, F095, F099, F100, F104, F109, F115, F123, F129, F130, F132, F141, F143, F144, F146, F154, F166, F167, F168, F169.
- [Python Software Foundation, Python 3.14.11 documentation, The Python standard library, Python Runtime Services, inspect, Inspect live objects, Types and members, class attributes, __name__ and __qualname__](https://docs.python.org/release/3.14.11/library/inspect.html), fetched 2026-12-18. F096, F112, F122.
- [Python Software Foundation, Python 3.14.11 documentation, The Python standard library, Generic Operating System Services, io, Core tools for working with streams, io, BufferedIOBase.readinto](https://docs.python.org/release/3.14.11/library/io.html), fetched 2026-12-18. F135, F145, F147, F157, F158, F159, F170, F171.
- [Python Software Foundation, Python 3.14.11 documentation, The Python standard library, File and Directory Access, pathlib, Object-oriented filesystem paths, pathlib, Pure paths, Operators](https://docs.python.org/release/3.14.11/library/pathlib.html), fetched 2026-12-18. F136, F148, F160, F172.
- [Python Software Foundation, Python 3.14.11 documentation, The Python standard library, Debugging and Profiling, pdb, The Python Debugger, Debugger commands, n(ext), stopping conditions](https://docs.python.org/release/3.14.11/library/pdb.html), fetched 2026-12-18. F174, F181, F188.
- [Python Software Foundation, Python 3.14.11 documentation, Python built-ins reference, Built-in Types, String Methods, str.isalpha, letter test](https://docs.python.org/release/3.14.11/builtins/stdtypes.html), fetched 2026-12-18. F050, F051, F052, F053, F054, F056, F057, F058, F059, F060, F061, F062, F063, F065, F066, F067, F068, F069, F164, F167.
- [Python Software Foundation, Python 3.14.11 documentation, The Python standard library, Python Runtime Services, traceback, Print or retrieve a stack traceback, TracebackException Objects, from_exception, capture_locals](https://docs.python.org/release/3.14.11/library/traceback.html), fetched 2026-12-18. F186, F195.
- [Python Software Foundation, Python 3.14.11 documentation, The Python standard library, Development Tools, unittest, Unit testing framework, Classes and functions, Test cases, TestCase.assertCountEqual, order](https://docs.python.org/release/3.14.11/library/unittest.html), fetched 2026-12-18. F173, F180, F187, F194.
- [Python Software Foundation, Python 3.14.11 documentation, The Python Language Reference, 8. Compound statements, 8.4.1. except clause, match order](https://docs.python.org/release/3.14.11/reference/compound_stmts.html), fetched 2026-12-18. F025, F031, F032, F034, F035, F044, F046, F069, F075, F090, F098, F108, F116, F121, F124, F127, F134, F138, F139, F150, F151, F162, F163.
- [Python Software Foundation, Python 3.14.11 documentation, The Python Language Reference, 3. Data model, Data model 3.3.1 __init__](https://docs.python.org/release/3.14.11/reference/datamodel.html), fetched 2026-12-18. F070, F073, F078, F080, F082, F084, F085, F089, F092, F093, F096, F097, F103, F104, F105, F106, F107, F111, F114, F119, F120, F121, F122, F152, F164, F165.
- [Python Software Foundation, Python 3.14.11 documentation, The Python Language Reference, 4. Execution model, 4.2.1. Binding of names, local variables](https://docs.python.org/release/3.14.11/reference/executionmodel.html), fetched 2026-12-18. F022, F042.
- [Python Software Foundation, Python 3.14.11 documentation, The Python Language Reference, 6. Expressions, 6.3.3. Calls, missing arguments](https://docs.python.org/release/3.14.11/reference/expressions.html), fetched 2026-12-18. F033, F064, F076, F088, F098, F100, F101, F106, F120, F125, F130, F131, F137, F141, F149, F153, F155, F161, F165.
- [Python Software Foundation, Python 3.14.11 documentation, The Python Language Reference, 5. The import system, 5.3.1. The module cache, cache lookup](https://docs.python.org/release/3.14.11/reference/import.html), fetched 2026-12-18. F003, F008, F009, F013, F015, F020, F021.
- [Python Software Foundation, Python 3.14.11 documentation, The Python Language Reference, 7. Simple statements, 7.11. The import statement, non-top-level modules](https://docs.python.org/release/3.14.11/reference/simple_stmts.html), fetched 2026-12-18. F001, F002, F007, F014, F019, F027, F033, F040, F041, F080, F081, F096, F113, F126, F140.
- [Python Software Foundation, Python 3.14.11 documentation, The Python Tutorial, 9. Classes, 9.2. Python Scopes and Namespaces, import bindings](https://docs.python.org/release/3.14.11/tutorial/classes.html), fetched 2026-12-18. F022, F033, F071, F072, F073, F074, F091, F102, F103, F110, F117, F118, F122, F164.
- [Python Software Foundation, Python 3.14.11 documentation, The Python Tutorial, 4. More Control Flow Tools, More Control Flow Tools 4.9.6 Lambda Expressions](https://docs.python.org/release/3.14.11/tutorial/controlflow.html), fetched 2026-12-18. F131, F143, F152, F164, F166.
- [Python Software Foundation, Python 3.14.11 documentation, The Python Tutorial, 5. Data Structures, 5.1.4. Nested List Comprehensions, matrix transposition](https://docs.python.org/release/3.14.11/tutorial/datastructures.html), fetched 2026-12-18. F142, F149, F153, F192, F199.
- [Python Software Foundation, Python 3.14.11 documentation, The Python Tutorial, 8. Errors and Exceptions, 8.3. Handling Exceptions, subclass matching](https://docs.python.org/release/3.14.11/tutorial/errors.html), fetched 2026-12-18. F025, F026, F027, F028, F029, F037, F038, F047.
- [Python Software Foundation, Python 3.14.11 documentation, The Python Tutorial, 7. Input and Output, Input and Output 7.2.1 readline](https://docs.python.org/release/3.14.11/tutorial/inputoutput.html), fetched 2026-12-18. F133, F134, F145, F156.
- [Python Software Foundation, Python 3.14.11 documentation, The Python Tutorial, 6. Modules, 6.1.2. The Module Search Path, final paragraph](https://docs.python.org/release/3.14.11/tutorial/modules.html), fetched 2026-12-18. F003, F004, F007, F008, F010, F016, F023.
- [Python Software Foundation, Python 3.14.11 documentation, The Python Tutorial, 12. Virtual Environments and Packages, 12.2. Creating Virtual Environments, first paragraph](https://docs.python.org/release/3.14.11/tutorial/venv.html), fetched 2026-12-18. F005, F011, F012, F017, F018.
- [Git project, Git 2.56.1 reference, git-merge manual, revised in 2.54.0, HOW TO RESOLVE CONFLICTS, Resolve the conflicts](https://git-scm.com/docs/git-merge), fetched 2026-12-18. F189.
- [The pip developers, pip documentation v26.3.1, pip freeze, Description, output format](https://pip.pypa.io/en/stable/cli/pip_freeze/), fetched 2026-12-18. F006.
- [The pip developers, pip documentation v26.3.1, pip install, Options, -r or --requirement](https://pip.pypa.io/en/stable/cli/pip_install/), fetched 2026-12-18. F012.
- [The pip developers, pip documentation v26.3.1, pip list, Description, installed packages](https://pip.pypa.io/en/stable/cli/pip_list/), fetched 2026-12-18. F024.
