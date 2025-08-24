import enhancePastedText from '../../src/paste/pasteTextEnhancer';

describe('enhancePastedText', () => {
	it('should replace spaces with "%20" in file paths', () => {
		const input = 'This is a file path: file:///Users/john/Documents/file with spaces.txt';
		const expectedOutput = 'This is a file path: file:///Users/john/Documents/file%20with%20spaces.txt';
		const output = enhancePastedText(input).then( () => {
				expect(output).toEqual(expectedOutput);
			}
		);
	});

	it('should not modify non-file paths', () => {
		const input = 'This is not a file path: https://example.com/file.txt';
		const expectedOutput = 'This is not a file path: https://example.com/file.txt';
		const output = enhancePastedText(input).then( () => {
				expect(output).toEqual(expectedOutput);
			}
		);
	});

	it('should modify multiple file URLs', () => {
		const input = 'This is a file path: file:///Users/john/Documents/file with spaces.txt\nThis is another file path: file:///Users/john/Documents/file with spaces.txt';
		const expectedOutput = 'This is a file path: file:///Users/john/Documents/file%20with%20spaces.txt\nThis is another file path: file:///Users/john/Documents/file%20with%20spaces.txt';
		const output = enhancePastedText(input).then( () => {
				expect(output).toEqual(expectedOutput);
			}
		);
	});

	describe('toMarkdownLink is true', () => {
		it('should convert to markdown link', () => {
			const input = 'This is a file path: file:///Users/john/Documents/file with spaces.txt';
			const expectedOutput = 'This is a file path: [file with spaces.txt](file:///Users/john/Documents/file%20with%20spaces.txt)';
			const output = enhancePastedText(input).then( () => {
					expect(output).toEqual(expectedOutput);
				}
			);
		});

		it('should convert images to markdown image links', () => {
			const input = 'This is a file path: file:///Users/john/Documents/file with spaces.png';
			const expectedOutput = 'This is a file path: ![file with spaces.png](file:///Users/john/Documents/file%20with%20spaces.png)';
			const output = enhancePastedText(input).then( () => {
					expect(output).toEqual(expectedOutput);
				}
			);
		});

		it('should convert a video with special characters properly', () => {
			const input = 'file:///home/kamil/Videos/howtos/How to Solve the 4x4 Rubik’s Cube (Beginners Method).mp4';
			const expectedOutput = '[How to Solve the 4x4 Rubik](file:///home/kamil/Videos/howtos/How%20to%20Solve%20the%204x4%20Rubik’s%20Cube%20(Beginners%20Method).mp4';
			const output = enhancePastedText(input).then( () => {
					expect(output).toEqual(expectedOutput);
				}
			);
		})
	});
});
