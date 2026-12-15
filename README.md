# Socratic Tutor
This project is a Socratic coding tutor built on the Eclipse Theia IDE framework. It implements an extension with custom widgets, testing controller, and agent configuration. To enable AI features, the `CSUGPT` provider must be set to an OpenAI-compatible endpoint and API key. See the [AI Gateway](https://apimanager.ai.colostate.edu/) for details.

## Getting started

Please install all necessary [prerequisites](https://github.com/eclipse-theia/theia/blob/master/doc/Developing.md#prerequisites).

    git clone https://github.com/eclipse-theia/theia
    cd theia
    npm install
    npm run compile

Place the contents of this project in a new directory under `theia`. Once inside, run `npm install` again. This will link the compiled code to the extension.

## Running the browser example

    npm run build:browser
    npm run start:browser

*or:*

    npm run build:browser
    cd browser-app
    npm start

*or:* launch `Start Browser Backend` configuration from VS code.

Open http://localhost:3000 in the browser.

## Running the Electron example

    npm run build:electron
    npm run start:electron

*or:*

    npm run build:electron
    cd electron-app
    npm start

*or:* launch `Start Electron Backend` configuration from VS code.

**The Electron version has not been tested. Browser is recommended.**

## Running the experiment

Copy the `problem` and `project` subdirectories to your home directory. It is currently hardcoded to use those because the application runs under Node's root, not the source root.

Experiment mode can be initiated by using the menu `F1 > Experiment: Start` and entering a participant ID. This will create a new workspace with the experiment files and open it in the IDE.

Use `F1 > View: Switch Perspective` to switch between Tutor and No Tutor modes depending on the assignment. After the experiment is completed, logs can be viewed under `~/project/<participantID>/.theia`.

To export the data, run `cd ~/project && node parse-convo.js <ids>`. Raw logs are not provided in this repo, because participants did not consent to having their conversations shared.

Data analysis was done using Microsoft Excel. Conversation exchanges were tagged in request-response pairs with at least one of the codes: Revealing, Repeating, or Restricting. 

# AI Disclosure
GitHub Copilot was used to assist with coding some parts of the application. Specifically, the testing and experiment services were largely AI written, due to the large amount of boilerplate involved.
