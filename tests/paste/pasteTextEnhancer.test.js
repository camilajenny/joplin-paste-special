"use strict";
exports.__esModule = true;
var pasteTextEnhancer_1 = require("../../src/paste/pasteTextEnhancer");
describe('enhancePastedText', function () {
    it('should replace spaces with "%20" in file paths', function () {
        var input = 'This is a file path: file:///Users/john/Documents/file with spaces.txt';
        var expectedOutput = 'This is a file path: file:///Users/john/Documents/file%20with%20spaces.txt';
        var output = (0, pasteTextEnhancer_1["default"])(input).then(function () {
            expect(output).toEqual(expectedOutput);
        });
    });
    it('should not modify non-file paths', function () {
        var input = 'This is not a file path: https://example.com/file.txt';
        var expectedOutput = 'This is not a file path: https://example.com/file.txt';
        var output = (0, pasteTextEnhancer_1["default"])(input).then(function () {
            expect(output).toEqual(expectedOutput);
        });
    });
    it('should modify multiple file URLs', function () {
        var input = 'This is a file path: file:///Users/john/Documents/file with spaces.txt\nThis is another file path: file:///Users/john/Documents/file with spaces.txt';
        var expectedOutput = 'This is a file path: file:///Users/john/Documents/file%20with%20spaces.txt\nThis is another file path: file:///Users/john/Documents/file%20with%20spaces.txt';
        var output = (0, pasteTextEnhancer_1["default"])(input).then(function () {
            expect(output).toEqual(expectedOutput);
        });
    });
    describe('toMarkdownLink is true', function () {
        it('should convert to markdown link', function () {
            var input = 'This is a file path: file:///Users/john/Documents/file with spaces.txt';
            var expectedOutput = 'This is a file path: [file with spaces.txt](file:///Users/john/Documents/file%20with%20spaces.txt)';
            var output = (0, pasteTextEnhancer_1["default"])(input).then(function () {
                expect(output).toEqual(expectedOutput);
            });
        });
        it('should convert images to markdown image links', function () {
            var input = 'This is a file path: file:///Users/john/Documents/file with spaces.png';
            var expectedOutput = 'This is a file path: ![file with spaces.png](file:///Users/john/Documents/file%20with%20spaces.png)';
            var output = (0, pasteTextEnhancer_1["default"])(input).then(function () {
                expect(output).toEqual(expectedOutput);
            });
        });
        it('should convert a video with special characters properly', function () {
            var input = 'file:///home/kamil/Videos/howtos/How to Solve the 4x4 Rubik’s Cube (Beginners Method).mp4';
            var expectedOutput = '[How to Solve the 4x4 Rubik](file:///home/kamil/Videos/howtos/How%20to%20Solve%20the%204x4%20Rubik’s%20Cube%20(Beginners%20Method).mp4';
            var output = (0, pasteTextEnhancer_1["default"])(input).then(function () {
                expect(output).toEqual(expectedOutput);
            });
        });
    });
});
