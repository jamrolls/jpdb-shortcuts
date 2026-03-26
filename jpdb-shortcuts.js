// NOTE: This file is for reference only. The canonical user script is at the location noted below.

// @name        JPDB.io Additional Keyboard Shortcuts
// @copyright   2023-2024 June McCormick
// @version     1.4
// @description Adds additional keyoard shortcuts and UI to JPDB.io that I found to be missing / convenient.
// @grant       none
// @author      June McCormick
// @source      https://jiv.us/apps/jpdb-shortcuts/jpdb-shortcuts.user.js
// @website     https://jiv.us/apps/jpdb-shortcuts
// @include     https://jpdb.io/*

/* Copyright © 2023-2024 June McCormick

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the “Software”), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

*/

var KeyEvent = (typeof KeyEvent === "object") ? KeyEvent : [];
const KEY_A = KeyEvent.DOM_VK_A || 65;
const KEY_D = KeyEvent.DOM_VK_D || 68;
const KEY_F = KeyEvent.DOM_VK_F || 70;
const KEY_J = KeyEvent.DOM_VK_J || 74;
const KEY_K = KeyEvent.DOM_VK_K || 75;
const KEY_L = KeyEvent.DOM_VK_L || 76;
const KEY_S = KeyEvent.DOM_VK_S || 83;
const KEY_T = KeyEvent.DOM_VK_T || 84;
const KEY_SLASH = KeyEvent.DOM_VK_SLASH || 191;

function keyboardHandler(ev) {
	// Local constants
	const key = ev.which;
	const alt = ev.altKey;
	const ctrl = ev.ctrlKey;
	const shift = ev.shiftKey;
	const focusedType = document.activeElement ? 
		document.activeElement.type:
		null;
	const inputFocused = (
		focusedType == 'textarea'
 		|| focusedType == 'text'
 		|| focusedType == 'search');	

	// Local variables
	var block = false;

	// Alt-key shortcuts (work regardless of focus)
	if(alt && !ctrl && !shift) {
		// Alt-A: Add first word to top list
		if(key == KEY_A) {
			let fds = getDropdownSubmit();
			if(fds.value && fds.value.substr(0,3) == 'Add') {
				fds.form.submit();
				block = true;
			}
		}
		// Alt-L: Switch to Learn
		if(key == KEY_L || key == KEY_J /* ま */) {
			document.location = 'https://jpdb.io/learn';
			block = true;
		}
		// Alt-S: Switch to Search
		// Alt-/: Switch to Search
		if(key == KEY_S || key == KEY_SLASH || key == KEY_D /* し */) { 
			document.location = 'https://jpdb.io';
			block = true;
		}
		// Alt-T: Switch to Stats
		if(key == KEY_T || key == KEY_F /* は */) {
			document.location = 'https://jpdb.io/stats';
			block = true;
		}
	}
	// Shift-key shortcuts (only work if not on text fields)
	if(shift && !alt && !ctrl && !inputFocused) {
		// S: Start learning session, if on the learn page already
		if(key == KEY_S) {
			if(document.forms[0] && document.forms[0].new_session) {
				document.forms[0].submit();
				block = true;
			}
		}
	}
	// Bare keypress shortcuts (only work outside of text fields)
	if(!alt && !ctrl && !shift && !inputFocused) {
		// s: Switch to Search
		// /: Switch to Search
		if(key == KEY_S || key == KEY_SLASH || key == KEY_D /* し */) {
			document.getElementById('q').focus();
			block = true;
		}
	}
	
	if(block) {
		ev.preventDefault();
		ev.stopPropagation();
	}
}

function showListStatus() {
	let results = document.querySelectorAll('div.result.vocabulary');
	results.forEach(result => { addListStatus(result); });
}

function addListStatus(result) {
	let fds = getDropdownSubmit(result);
	let td = getTagsDiv(result);
	if(!fds || !fds.value || !td) return;
	let added = fds.value.substr(0,3) == 'Rem';
	if(added) {
		let div = document.createElement('div');
		div.setAttribute('class', 'tag');
		div.textContent = 'In Top List';
		td.appendChild(div);
	}
}

function getDropdownSubmit(result) {
	return result.querySelector(
		'div.dropdown-content > ul > li form.link-like input[type="submit"]');
}

function getTagsDiv(result) {
	return result.querySelector('div.tags.xbox');
}

window.addEventListener("keydown", keyboardHandler, false);
showListStatus();
