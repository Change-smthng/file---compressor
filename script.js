/* 
	Author : Samir Paul
*/

/// min heap implementation 
class MinHeap {
	constructor() {
		this.heap_array = [];
	}

	/// returns size of the min heap 
	size() {
		return this.heap_array.length;
	}

	/// returns if the heap is empty 
	empty() {
		return (this.size() === 0);
	}
	
	/// insert a new value in the heap 
	push(value) {
		this.heap_array.push(value);
		this.up_heapify();
	}

	/// updates heap by up heapifying
	up_heapify() {
		var current_index = this.size() - 1;
		while (current_index > 0) {
			var current_element = this.heap_array[current_index];
			var parent_index = Math.trunc((current_index - 1) / 2);
			var parent_element = this.heap_array[parent_index];

			if (parent_element[0] < current_element[0]) {
				break;
			}
			else {
				this.heap_array[parent_index] = current_element;
				this.heap_array[current_index] = parent_element;
				current_index = parent_index;
			}
		}
	}

	/// returns the top element (smallest value element)
	top() {
		return this.heap_array[0];
	}

	/// delete the top element
	pop() {
		if (this.empty() == false) {
			var last_index = this.size() - 1;
			this.heap_array[0] = this.heap_array[last_index];
			this.heap_array.pop();
			this.down_heapify();
		}
	}

	/// updates heap by down heapifying
	down_heapify() {
		var current_index = 0;
		var current_element = this.heap_array[0];
		while (current_index < this.size()) {
			var child_index1 = (current_index * 2) + 1;
			var child_index2 = (current_index * 2) + 2;
			if (child_index1 >= this.size() && child_index2 >= this.size()) {
				break;
			}
			else if (child_index2 >= this.size()) {
				let child_element1 = this.heap_array[child_index1];
				if (current_element[0] < child_element1[0]) {
					break;
				}
				else {
					this.heap_array[child_index1] = current_element;
					this.heap_array[current_index] = child_element1;
					current_index = child_index1;
				}
			}
			else {
				var child_element1 = this.heap_array[child_index1];
				var child_element2 = this.heap_array[child_index2];
				if (current_element[0] < child_element1[0] && current_element[0] < child_element2[0]) {
					break;
				}
				else {
					if (child_element1[0] < child_element2[0]) {
						this.heap_array[child_index1] = current_element;
						this.heap_array[current_index] = child_element1;
						current_index = child_index1;
					}
					else {
						this.heap_array[child_index2] = current_element;
						this.heap_array[current_index] = child_element2;
						current_index = child_index2;
					}
				}
			}
		}
	}
}

/// coder decoder class
class Codec {

	/// dfs
	getCodes(node, curr_code) {
		/// is leaf node
		if (typeof (node[1]) === "string") {
			/// alternate way
			this.codes[node[1]] = curr_code;
			return;
		}

		/// go left 
		this.getCodes(node[1][0], curr_code + '0');
		/// go right
		this.getCodes(node[1][1], curr_code + '1');
	}

	/// Improved Huffman tree serialization with better encoding
	make_string(node) {
		if (typeof (node[1]) === "string") {
			// Use a more compact representation for single characters
			return "'" + node[1];
		}
		return '0' + this.make_string(node[1][0]) + '1' + this.make_string(node[1][1]);
	}

	/// make string into huffman tree
	make_tree(tree_string) {
		let node = [];
		if (tree_string[this.index] === "'") {
			this.index++;
			node.push(tree_string[this.index]);
			this.index++;
			return node;
		}
		this.index++;
		node.push(this.make_tree(tree_string)); // find and push left child
		this.index++;
		node.push(this.make_tree(tree_string)); // find and push right child
		return node;
	}

	/// Enhanced Run-Length Encoding for repeated characters
	runLengthEncode(data, threshold = 3) {
		if (data.length === 0) return "";
		
		let result = "";
		let count = 1;
		let current = data[0];
		
		for (let i = 1; i < data.length; i++) {
			if (data[i] === current) {
				count++;
			} else {
				// Encode the run - only encode if it saves space
				if (count > threshold) {
					// Use special marker for runs longer than threshold
					result += "§" + count.toString() + current;
				} else {
					// Just repeat the character normally
					result += current.repeat(count);
				}
				current = data[i];
				count = 1;
			}
		}
		
		// Handle the last run
		if (count > threshold) {
			result += "§" + count.toString() + current;
		} else {
			result += current.repeat(count);
		}
		
		return result;
	}

	/// Run-Length Decoding
	runLengthDecode(data) {
		let result = "";
		let i = 0;
		
		while (i < data.length) {
			if (data[i] === "§") {
				// Find the number
				let numStr = "";
				i++;
				while (i < data.length && data[i] >= '0' && data[i] <= '9') {
					numStr += data[i];
					i++;
				}
				if (i < data.length) {
					let count = parseInt(numStr);
					let char = data[i];
					result += char.repeat(count);
					i++;
				}
			} else {
				result += data[i];
				i++;
			}
		}
		
		return result;
	}

	/// Aggressive preprocessing for maximum compression
	aggressivePreprocessing(data) {
		if (data.length === 0) return data;
		
		let result = data;
		
		// Replace common patterns with shorter symbols
		const patterns = [
			{ pattern: '  ', replacement: '§' },  // Double spaces
			{ pattern: '\n\n', replacement: '¶' }, // Double newlines
			{ pattern: '\t', replacement: '→' },   // Tabs
			{ pattern: '  ', replacement: '§' }    // Multiple spaces
		];
		
		for (const { pattern, replacement } of patterns) {
			result = result.replace(new RegExp(pattern, 'g'), replacement);
		}
		
		// Simple dictionary compression for repeated words
		const words = result.split(/\s+/);
		const wordCount = {};
		const commonWords = [];
		
		// Find most common words
		for (const word of words) {
			if (word.length > 3) { // Only consider words longer than 3 chars
				wordCount[word] = (wordCount[word] || 0) + 1;
			}
		}
		
		// Get top 5 most common words
		const sortedWords = Object.entries(wordCount)
			.sort(([,a], [,b]) => b - a)
			.slice(0, 5);
		
		// Replace common words with short codes
		for (let i = 0; i < sortedWords.length; i++) {
			const [word, count] = sortedWords[i];
			if (count > 2) { // Only replace if word appears more than twice
				const code = `@${i}`;
				result = result.replace(new RegExp(`\\b${word}\\b`, 'g'), code);
				commonWords.push(word);
			}
		}
		
		// Add dictionary to the beginning
		if (commonWords.length > 0) {
			result = `DICT:${commonWords.join('|')}:${result}`;
		}
		
		return result;
	}

	/// Aggressive preprocessing reversal for maximum compression
	aggressivePreprocessingReversal(data) {
		if (data.length === 0) return data;
		
		let result = data;
		
		// Check if dictionary compression was used
		if (result.startsWith('DICT:')) {
			const dictEnd = result.indexOf(':', 5);
			const dict = result.substring(5, dictEnd);
			const words = dict.split('|');
			
			// Remove dictionary header
			result = result.substring(dictEnd + 1);
			
			// Replace codes with original words
			for (let i = 0; i < words.length; i++) {
				const code = `@${i}`;
				result = result.replace(new RegExp(code, 'g'), words[i]);
			}
		}
		
		// Reverse pattern replacements
		const patterns = [
			{ pattern: '§', replacement: '  ' },  // Double spaces
			{ pattern: '¶', replacement: '\n\n' }, // Double newlines
			{ pattern: '→', replacement: '\t' },   // Tabs
		];
		
		for (const { pattern, replacement } of patterns) {
			result = result.replace(new RegExp(pattern, 'g'), replacement);
		}
		
		return result;
	}

	/// Helper method to detect numerical data
	isNumericalData(data) {
		const numericalChars = /^[0-9\s]+$/;
		return numericalChars.test(data);
	}

	/// Improved encoder function with RLE preprocessing
	encode(data, settings = { level: 5, rleThreshold: 3 }) {
		// Apply compression level optimizations
		let processedData = data;
		
		// Level 1-3: Fast compression - minimal processing
		if (settings.level <= 3) {
			// Skip RLE for very fast compression
			processedData = data;
		}
		// Level 4-6: Balanced compression - standard processing
		else if (settings.level <= 6) {
			// Apply RLE with standard threshold
			processedData = this.runLengthEncode(data, settings.rleThreshold);
		}
		// Level 7-9: Maximum compression - aggressive processing
		else {
			// Apply aggressive RLE with lower threshold
			processedData = this.runLengthEncode(data, Math.max(2, settings.rleThreshold - 1));
			
			// Apply additional preprocessing for maximum compression
			processedData = this.aggressivePreprocessing(processedData);
		}
		
		this.heap = new MinHeap();

		var mp = new Map();
		for (let i = 0; i < processedData.length; i++) {
			if (mp.has(processedData[i])) {
				let foo = mp.get(processedData[i]);
				mp.set(processedData[i], foo + 1);
			}
			else {
				mp.set(processedData[i], 1);
			}
		}
		
		if (mp.size === 0) {
			let final_string = "zer#";
			let output_message = "Compression complete and file sent for download. " + '\n' + "Compression Ratio : " + (data.length / final_string.length).toPrecision(6);
			return [final_string, output_message];
		}

		if (mp.size === 1) {
			let key, value;
			for (let [k, v] of mp) {
				key = k;
				value = v;
			}
			let final_string = "one" + '#' + key + '#' + value.toString();
			let output_message = "Compression complete and file sent for download. " + '\n' + "Compression Ratio : " + (data.length / final_string.length).toPrecision(6);
			return [final_string, output_message];
		}
		
		for (let [key, value] of mp) {
			this.heap.push([value, key]);
		}

		while (this.heap.size() >= 2) {
			let min_node1 = this.heap.top();
			this.heap.pop();
			let min_node2 = this.heap.top();
			this.heap.pop();
			this.heap.push([min_node1[0] + min_node2[0], [min_node1, min_node2]]);
		}
		var huffman_tree = this.heap.top();
		this.heap.pop();
		this.codes = {};
		this.getCodes(huffman_tree, "");

		/// convert data into coded data
		let binary_string = "";
		for (let i = 0; i < processedData.length; i++) {
			binary_string += this.codes[processedData[i]];
		}
		
		// Improved padding calculation
		let padding_length = (8 - (binary_string.length % 8)) % 8;
		for (let i = 0; i < padding_length; i++) {
			binary_string += '0';
		}
		
		let encoded_data = "";
		for (let i = 0; i < binary_string.length;) {
			let curr_num = 0;
			for (let j = 0; j < 8; j++, i++) {
				curr_num *= 2;
				curr_num += binary_string[i] - '0';
			}
			encoded_data += String.fromCharCode(curr_num);
		}
		
		let tree_string = this.make_string(huffman_tree);
		let ts_length = tree_string.length;
		
		// Add compression flags
		let compression_level = settings.level.toString();
		let rle_flag = processedData.length < data.length ? "1" : "0";
		let final_string = compression_level + '#' + rle_flag + '#' + ts_length.toString() + '#' + padding_length.toString() + '#' + tree_string + encoded_data;
		
		let output_message = "Compression complete and file sent for download. " + '\n' + "Compression Ratio : " + (data.length / final_string.length).toPrecision(6);
		return [final_string, output_message];
	}

	/// Improved decoder function
	decode(data) {
		let k = 0;
		let temp = "";
		while (k < data.length && data[k] != '#') {
			temp += data[k];
			k++;
		}
		
		if (k == data.length){
			showNotification('error', 'Invalid File', 'Please submit a valid compressed .txt file to decompress and try again!');
			location.reload();
			return;
		}
		
		if (temp === "zer") {
			let decoded_data = "";
			let output_message = "Decompression complete and file sent for download.";
			return [decoded_data, output_message];
		}
		
		if (temp === "one") {
			data = data.slice(k + 1);
			k = 0;
			temp = "";
			while (data[k] != '#') {
				temp += data[k];
				k++;
			}
			let one_char = temp;
			data = data.slice(k + 1);
			let str_len = parseInt(data);
			let decoded_data = "";
			for (let i = 0; i < str_len; i++) {
				decoded_data += one_char;
			}
			let output_message = "Decompression complete and file sent for download.";
			return [decoded_data, output_message];
		}
		
		// Check compression level and RLE usage
		let compression_level = parseInt(temp);
		data = data.slice(k + 1);
		
		k = 0;
		temp = "";
		while (data[k] != '#') {
			temp += data[k];
			k++;
		}
		let rle_used = temp === "1";
		data = data.slice(k + 1);
		
		k = 0;
		temp = "";
		while (data[k] != '#') {
			temp += data[k];
			k++;
		}
		let ts_length = parseInt(temp);
		
		data = data.slice(k + 1);
		k = 0;
		temp = "";
		while (data[k] != '#') {
			temp += data[k];
			k++;
		}
		data = data.slice(k + 1);
		let padding_length = parseInt(temp);
		
		temp = "";
		for (k = 0; k < ts_length; k++) {
			temp += data[k];
		}
		data = data.slice(k);
		let tree_string = temp;
		temp = "";
		for (k = 0; k < data.length; k++) {
			temp += data[k];
		}
		let encoded_data = temp;
		this.index = 0;
		var huffman_tree = this.make_tree(tree_string);

		let binary_string = "";
		/// retrieve binary string from encoded data
		for (let i = 0; i < encoded_data.length; i++) {
			let curr_num = encoded_data.charCodeAt(i);
			let curr_binary = "";
			for (let j = 7; j >= 0; j--) {
				let foo = curr_num >> j;
				curr_binary = curr_binary + (foo & 1);
			}
			binary_string += curr_binary;
		}
		/// remove padding
		binary_string = binary_string.slice(0, -padding_length);

		/// decode the data using binary string and huffman tree
		let decoded_data = "";
		let node = huffman_tree;
		for (let i = 0; i < binary_string.length; i++) {
			if (binary_string[i] === '1') {
				node = node[1];
			}
			else {
				node = node[0];
			}

			if (typeof (node[0]) === "string") {
				decoded_data += node[0];
				node = huffman_tree;
			}
		}
		
		// Apply RLE decoding if it was used
		if (rle_used) {
			decoded_data = this.runLengthDecode(decoded_data);
		}
		
		// Apply aggressive preprocessing reversal if maximum compression was used
		if (compression_level >= 7) {
			decoded_data = this.aggressivePreprocessingReversal(decoded_data);
		}
		
		let output_message = "Decompression complete and file sent for download.";
		return [decoded_data, output_message];
	}
}

/// Notification System
function showNotification(type, title, message, duration = 5000) {
    const container = document.getElementById('notificationContainer');
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    const icons = {
        success: '✅',
        warning: '⚠️',
        error: '❌',
        info: 'ℹ️'
    };
    
    notification.innerHTML = `
        <div class="notification-icon">${icons[type]}</div>
        <div class="notification-content">
            <div class="notification-title">${title}</div>
            <div class="notification-message">${message}</div>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">×</button>
    `;
    
    container.appendChild(notification);
    
    // Trigger animation
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Auto remove after duration
    if (duration > 0) {
        setTimeout(() => {
            notification.classList.add('hide');
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.remove();
                }
            }, 300);
        }, duration);
    }
}

/// Loading Animation System
function showLoading(title = "Processing...", subtitle = "Please wait while we process your file") {
    const overlay = document.getElementById('loadingOverlay');
    const loadingTitle = document.getElementById('loadingTitle');
    const loadingSubtitle = document.getElementById('loadingSubtitle');
    const progressBar = document.getElementById('loadingProgressBar');
    
    loadingTitle.textContent = title;
    loadingSubtitle.textContent = subtitle;
    progressBar.style.width = '0%';
    
    // Reset all steps
    const steps = document.querySelectorAll('.loading-step');
    steps.forEach(step => {
        step.classList.remove('active', 'completed');
    });
    
    overlay.classList.add('show');
    
    // Start progress animation
    let progress = 0;
    const progressInterval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress > 90) progress = 90;
        progressBar.style.width = progress + '%';
    }, 200);
    
    return {
        updateStep: (stepNumber, status = 'active') => {
            const step = document.getElementById(`step${stepNumber}`);
            if (step) {
                step.classList.remove('active', 'completed');
                step.classList.add(status);
            }
        },
        updateProgress: (percent) => {
            progressBar.style.width = percent + '%';
        },
        updateTitle: (title) => {
            loadingTitle.textContent = title;
        },
        updateSubtitle: (subtitle) => {
            loadingSubtitle.textContent = subtitle;
        },
        hide: () => {
            clearInterval(progressInterval);
            progressBar.style.width = '100%';
            setTimeout(() => {
                overlay.classList.remove('show');
            }, 500);
        }
    };
}

/// onload function
window.onload = function () {
	console.log("here onload");

	/// accesing dom elements
	decodeBtn = document.getElementById("decode");
	encodeBtn = document.getElementById("encode");
	fileForm = document.getElementById("fileform");
	uploadFile = document.getElementById("uploadfile")
	submitBtn = document.getElementById("submitbtn");
	step1 = document.getElementById("step1");
	step2 = document.getElementById("step2");
	step2_5 = document.getElementById("step2-5");
	step3 = document.getElementById("step3");
	
	// Compression settings elements
	compressionLevelSlider = document.getElementById("compressionLevel");
	rleThresholdSlider = document.getElementById("rleThreshold");
	compressionValue = document.getElementById("compressionValue");
	compressionDescription = document.getElementById("compressionDescription");
	rleThresholdValue = document.getElementById("rleThresholdValue");

	isSubmitted = false;
	codecObj = new Codec();
	
	// Compression settings
	let compressionSettings = {
		level: 5,
		rleThreshold: 3
	};

	// Compression level slider event listener
	compressionLevelSlider.addEventListener('input', function() {
		const level = parseInt(this.value);
		compressionSettings.level = level;
		
		let levelText, description;
		if (level <= 3) {
			levelText = `Fast (${level})`;
			description = "Fast compression with minimal processing time";
		} else if (level <= 6) {
			levelText = `Balanced (${level})`;
			description = "Balanced compression for good speed and file size reduction";
		} else {
			levelText = `Maximum (${level})`;
			description = "Maximum compression with longer processing time";
		}
		
		compressionValue.textContent = levelText;
		compressionDescription.textContent = description;
	});

	// RLE threshold slider event listener
	rleThresholdSlider.addEventListener('input', function() {
		const threshold = parseInt(this.value);
		compressionSettings.rleThreshold = threshold;
		rleThresholdValue.textContent = `${threshold} characters`;
	});

	/// called when submit button is clicked
	submitBtn.onclick = function () {
		var uploadedFile = uploadFile.files[0];
		if (uploadedFile === undefined) {
			showNotification('error', 'No File Selected', 'Please upload a valid .txt file and try again!');
			return;
		}
		let nameSplit = uploadedFile.name.split('.');
		var extension = nameSplit[nameSplit.length - 1].toLowerCase();
		if (extension != "txt") {
			showNotification('error', 'Invalid File Type', 'Please upload a valid .txt file. Current file type: .' + extension);
			return;
		}				
		showNotification('success', 'File Submitted!', 'Your file has been successfully uploaded and is ready for processing.');
		isSubmitted = true;		
		onclickChanges("Done!! File uploaded !", step1);
	}

	/// called when compress button is clicked
	encodeBtn.onclick = function () {
		console.log("encode onclick");
		var uploadedFile = uploadFile.files[0];
		if (uploadedFile === undefined) {
			showNotification('error', 'No File Selected', 'Please upload a file and try again!');
			return;
		}
		if (isSubmitted === false) {
			showNotification('error', 'File Not Submitted', 'Please click the submit button on the previous step to submit the file and try again!');
			return;
		}
		console.log(uploadedFile.size);
		if(uploadedFile.size === 0){
			showNotification('warning', 'Empty File Warning', 'You have uploaded an empty file! The compressed file might be larger than the original. Better compression ratios are achieved for larger file sizes.');
		}	
		else if(uploadedFile.size <= 350){
			showNotification('warning', 'Small File Warning', 'The uploaded file is very small (' + uploadedFile.size + ' bytes)! The compressed file might be larger than the original. Better compression ratios are achieved for larger file sizes.');
		}
		else if(uploadedFile.size < 1000){
			showNotification('warning', 'Small File Notice', 'The uploaded file is small (' + uploadedFile.size + ' bytes). The compression ratio might be lower than expected. Better compression ratios are achieved for larger file sizes.');
		}	
		
		// Show compression settings
		step2_5.style.display = 'block';
		step2_5.scrollIntoView({ behavior: 'smooth' });
		
		// Add a button to proceed with compression
		const proceedBtn = document.createElement('button');
		proceedBtn.className = 'upload-btn';
		proceedBtn.innerHTML = '<span class="btn-icon">⚡</span><span class="btn-text">Start Compression</span>';
		proceedBtn.onclick = function() {
			// Show loading animation
			const loading = showLoading("Compressing File...", "Please wait while we compress your file");
			
			// Update step 1
			setTimeout(() => {
				loading.updateStep(1, 'active');
				loading.updateSubtitle("Analyzing file structure and patterns...");
			}, 500);
			
			// Update step 2
			setTimeout(() => {
				loading.updateStep(1, 'completed');
				loading.updateStep(2, 'active');
				loading.updateSubtitle("Applying compression algorithm...");
			}, 1500);
			
			// Update step 3
			setTimeout(() => {
				loading.updateStep(2, 'completed');
				loading.updateStep(3, 'active');
				loading.updateSubtitle("Generating compressed file...");
			}, 2500);
			
			// Start actual compression with non-blocking approach
			setTimeout(() => {
				onclickChanges("Done!! Your file will be Compressed", step2);
				onclickChanges2("Compressing your file ...", "Compressed");
				var fileReader = new FileReader();
				fileReader.onload = function (fileLoadedEvent) {
					let text = fileLoadedEvent.target.result;
					
					// Use setTimeout to prevent blocking the UI
					setTimeout(() => {
						try {
							let [encodedString, outputMsg] = codecObj.encode(text, compressionSettings);
							
							// Use another setTimeout for file download
							setTimeout(() => {
								myDownloadFile(uploadedFile.name.split('.')[0] + "_compressed.txt", encodedString);
								ondownloadChanges(outputMsg);
								
								// Hide loading animation
								loading.hide();
							}, 100);
						} catch (error) {
							loading.hide();
							showNotification('error', 'Compression Error', 'An error occurred during compression: ' + error.message);
						}
					}, 50);
				}
				fileReader.readAsText(uploadedFile, "UTF-8");
			}, 3000);
		};
		
		// Add the button to the compression settings
		const settingsContent = step2_5.querySelector('.step-content');
		const existingBtn = settingsContent.querySelector('.upload-btn');
		if (existingBtn) {
			existingBtn.remove();
		}
		settingsContent.appendChild(proceedBtn);
	}

	// called when decompress button is clicked
	decodeBtn.onclick = function () {
		console.log("decode onclick");
		var uploadedFile = uploadFile.files[0];
		if (uploadedFile === undefined) {
			showNotification('error', 'No File Selected', 'Please upload a file and try again!');
			return;
		}
		if (isSubmitted === false) {
			showNotification('error', 'File Not Submitted', 'Please click the submit button on the previous step to submit the file and try again!');
			return;
		}
		
		// Hide compression settings for decompression
		step2_5.style.display = 'none';
		
		// Show loading animation for decompression
		const loading = showLoading("Decompressing File...", "Please wait while we decompress your file");
		
		// Update step 1
		setTimeout(() => {
			loading.updateStep(1, 'active');
			loading.updateSubtitle("Reading compressed file...");
		}, 500);
		
		// Update step 2
		setTimeout(() => {
			loading.updateStep(1, 'completed');
			loading.updateStep(2, 'active');
			loading.updateSubtitle("Applying decompression algorithm...");
		}, 1000);
		
		// Update step 3
		setTimeout(() => {
			loading.updateStep(2, 'completed');
			loading.updateStep(3, 'active');
			loading.updateSubtitle("Generating decompressed file...");
		}, 2000);
		
		// Start actual decompression with non-blocking approach
		setTimeout(() => {
			onclickChanges("Done!! Your file will be De-compressed", step2);
			onclickChanges2("De-compressing your file ...", "De-compressed");
			var fileReader = new FileReader();
			fileReader.onload = function (fileLoadedEvent) {
				let text = fileLoadedEvent.target.result;
				
				// Use setTimeout to prevent blocking the UI
				setTimeout(() => {
					try {
						let [decodedString, outputMsg] = codecObj.decode(text);
						
						// Use another setTimeout for file download
						setTimeout(() => {
							myDownloadFile(uploadedFile.name.split('.')[0] + "_decompressed.txt", decodedString);
							ondownloadChanges(outputMsg);
							
							// Hide loading animation
							loading.hide();
						}, 100);
					} catch (error) {
						loading.hide();
						showNotification('error', 'Decompression Error', 'An error occurred during decompression: ' + error.message);
					}
				}, 50);
			}
			fileReader.readAsText(uploadedFile, "UTF-8");
		}, 2500);
	}

}

/// changes dom when step 1 and is complete ( step 2 is running)
function onclickChanges(firstMsg, step) {
	step.innerHTML = "";
	
	// Create completion container
	let completionContainer = document.createElement("div");
	completionContainer.style.cssText = "display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 2rem;";
	
	// Create success icon (using CSS instead of image for better control)
	let successIcon = document.createElement("div");
	successIcon.innerHTML = "✅";
	successIcon.style.cssText = "font-size: 3rem; margin-bottom: 1rem; animation: successPulse 0.6s ease-out;";
	
	// Create message
	let msg = document.createElement("span");
	msg.className = "text2";
	msg.innerHTML = firstMsg;
	msg.style.cssText = "font-size: 1.1rem; color: #28a745; font-weight: 600; text-align: center;";
	
	completionContainer.appendChild(successIcon);
	completionContainer.appendChild(msg);
	step.appendChild(completionContainer);
}

/// changes dom when step 2 is complete (step 3 is running)
function onclickChanges2(secMsg, word) {
	decodeBtn.disabled = true;
	encodeBtn.disabled = true;
	step3.innerHTML = "";
	let msg2 = document.createElement("span");
	msg2.className = "text2";
	msg2.innerHTML = secMsg;
	step3.appendChild(msg2);
	// var br = document.createElement("br");
	// step3.appendChild(br);
	let msg3 = document.createElement("span");
	msg3.className = "text2";
	msg3.innerHTML = " , " + word + " file will be downloaded automatically!";
	step3.appendChild(msg3);
}

/// function to download file
function myDownloadFile(fileName, text) {
	let a = document.createElement('a');
	a.href = "data:application/octet-stream," + encodeURIComponent(text);
	a.download = fileName;
	a.click();
}

/// changed dom when file is downloaded (step 3 complete)
function ondownloadChanges(outputMsg) {
	step3.innerHTML = "";
	
	// Create completion container
	let completionContainer = document.createElement("div");
	completionContainer.style.cssText = "display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 2rem;";
	
	// Create success icon
	let successIcon = document.createElement("div");
	successIcon.innerHTML = "✅";
	successIcon.style.cssText = "font-size: 3rem; margin-bottom: 1rem; animation: successPulse 0.6s ease-out;";
	
	// Create message
	let msg3 = document.createElement("span");
	msg3.className = "text2";
	msg3.innerHTML = outputMsg;
	msg3.style.cssText = "font-size: 1rem; color: #28a745; font-weight: 600; text-align: center; line-height: 1.5;";
	
	completionContainer.appendChild(successIcon);
	completionContainer.appendChild(msg3);
	step3.appendChild(completionContainer);
}


$("form").on("change", ".file-upload-field", function(){ 
    $(this).parent(".file-upload-wrapper").attr("data-text",         $(this).val().replace(/.*(\/|\\)/, '') );
});