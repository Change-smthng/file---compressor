
<div align="center">
  <img src="assets/txt-logo.png" alt="Text Compressor Logo" width="120" height="120">
  <h1>📦 Text File Compressor & Decompressor</h1>
  <p><strong>Advanced Huffman Coding Compression Tool</strong></p>
  
  [![Live Demo](https://img.shields.io/badge/Live%20Demo-Available-brightgreen?style=for-the-badge)](https://txt-compressor.vercel.app/)
  [![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)
  [![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?style=for-the-badge&logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
  [![HTML5](https://img.shields.io/badge/HTML5-5.0-orange?style=for-the-badge&logo=html5)](https://developer.mozilla.org/en-US/docs/Web/HTML)
  [![CSS3](https://img.shields.io/badge/CSS3-3.0-blue?style=for-the-badge&logo=css3)](https://developer.mozilla.org/en-US/docs/Web/CSS)
</div>

---

## 🎯 **Overview**

A modern, web-based text file compression and decompression tool that uses **Huffman Coding Algorithm** for lossless data compression. This application provides an intuitive interface for compressing and decompressing `.txt` files with multiple compression levels and real-time feedback.

### ✨ **Key Features**

- 🔄 **Lossless Compression** - Perfect data reconstruction
- ⚡ **Multiple Compression Levels** - From fast to maximum compression
- 🎨 **Modern UI/UX** - Responsive design with smooth animations
- 📱 **Mobile Friendly** - Works on all devices
- 🚀 **Real-time Processing** - Live compression feedback
- 📊 **Compression Analytics** - Detailed compression ratios
- 🎓 **Educational Content** - Learn about Huffman coding

---

## 🌐 **Live Demo**

**Try it now!** Visit our live demo:
- **Primary**: [txt-compressor.vercel.app](https://txt-compressor.vercel.app/)
- **Alternative**: [txt-compressor.netlify.app](https://txt-compressor.netlify.app/)

---

## 🛠️ **Technology Stack**

| Technology | Purpose | Version |
|------------|---------|---------|
| **HTML5** | Structure & Semantics | 5.0 |
| **CSS3** | Styling & Animations | 3.0 |
| **JavaScript** | Core Logic & Algorithms | ES6+ |
| **Bootstrap** | UI Framework | 5.0 |
| **Huffman Coding** | Compression Algorithm | - |

---

## 🚀 **Quick Start**

### **Local Development**

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/txt-compressor.git
   cd txt-compressor
   ```

2. **Start the server**
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx http-server -p 8000
   
   # Using PHP
   php -S localhost:8000
   ```

3. **Open in browser**
   ```
   http://localhost:8000
   ```

### **Usage Instructions**

1. **Upload File**
   - Click "Choose .txt file" or drag & drop
   - Supported format: `.txt` files only
   - Click "Upload File" to proceed

2. **Select Action**
   - **Compress**: Reduce file size
   - **Decompress**: Restore original file

3. **Choose Compression Level** (Compression only)
   - **Levels 1-3**: Fast compression
   - **Levels 4-6**: Balanced compression
   - **Levels 7-9**: Maximum compression

4. **Download Result**
   - File downloads automatically
   - Compression ratio displayed
   - Original file preserved

---

## 🔧 **Compression Algorithm**

### **Huffman Coding**
This project implements the **Huffman Coding Algorithm**, a lossless data compression technique that:

- **Analyzes character frequency** in the input text
- **Builds a binary tree** based on character probabilities
- **Assigns variable-length codes** to characters
- **Most frequent characters** get shorter codes
- **Least frequent characters** get longer codes

### **Compression Process**
1. **Frequency Analysis** - Count character occurrences
2. **Tree Construction** - Build Huffman tree
3. **Code Generation** - Assign binary codes
4. **Data Encoding** - Convert text to binary
5. **File Output** - Save compressed data

### **Compression Levels**

| Level | Type | Description | Use Case |
|-------|------|-------------|----------|
| **1-3** | Fast | Basic Huffman coding | Quick compression |
| **4-6** | Balanced | Huffman + RLE | Good balance |
| **7-9** | Maximum | Huffman + RLE + Preprocessing | Best compression |

---

## 📁 **Project Structure**

```
txt-compressor/
├── 📄 index.html              # Main application
├── 📄 script.js               # Core JavaScript logic
├── 📄 styles.css              # Styling and animations
├── 📄 codec_implementation.js # Huffman coding implementation
├── 📄 heap_implementation.js  # MinHeap data structure
├── 📄 info.html              # Educational content
├── 📄 README.md              # This file
├── 📁 assets/                # Images and icons
│   ├── 📄 txt-logo.png
│   ├── 📄 favicon.ico
│   ├── 📄 upload.gif
│   ├── 📄 action.gif
│   └── 📄 emoji.gif
└── 📁 images/                # Documentation images
    ├── 📁 info-images/       # Algorithm explanations
    └── 📁 readme-images/     # Screenshots
```

---

## 🎨 **Features in Detail**

### **User Interface**
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Modern Animations** - Smooth transitions and loading effects
- **Progress Indicators** - Real-time compression status
- **Error Handling** - Clear error messages and validation
- **File Validation** - Ensures only `.txt` files are processed

### **Compression Features**
- **Lossless Compression** - No data loss during compression
- **Multiple Levels** - 9 different compression levels
- **RLE Integration** - Run-Length Encoding for repeated characters
- **Smart Preprocessing** - Optimizes data before compression
- **Compression Analytics** - Shows compression ratios and savings

### **Performance**
- **Fast Processing** - Optimized algorithms for quick compression
- **Memory Efficient** - Minimal memory usage
- **Browser Compatible** - Works on all modern browsers
- **No Dependencies** - Pure HTML, CSS, and JavaScript

---

## 📊 **Compression Examples**

### **Sample Results**

| File Type | Original Size | Compressed Size | Compression Ratio |
|-----------|---------------|-----------------|-------------------|
| **Short Text** | 1.2 KB | 0.8 KB | 1.5x |
| **Medium Text** | 15.7 KB | 9.2 KB | 1.7x |
| **Long Text** | 125.3 KB | 68.9 KB | 1.8x |
| **Repeated Text** | 50.0 KB | 12.5 KB | 4.0x |

### **Best Compression Scenarios**
- **Text with repeated words/phrases**
- **Large files with common patterns**
- **Documents with frequent characters**
- **Data with predictable patterns**

---

## 🎓 **Educational Value**

This project serves as an excellent learning resource for:

- **Data Compression Algorithms**
- **Huffman Coding Implementation**
- **JavaScript Data Structures**
- **Web Development Best Practices**
- **Algorithm Visualization**

### **Learning Resources**
- **Info Page**: Detailed explanation of Huffman coding
- **Code Comments**: Well-documented source code
- **Visual Examples**: Step-by-step algorithm demonstration
- **Interactive Interface**: Hands-on learning experience

---

## 🔍 **Browser Support**

| Browser | Version | Status |
|---------|---------|--------|
| **Chrome** | 60+ | ✅ Full Support |
| **Firefox** | 55+ | ✅ Full Support |
| **Safari** | 12+ | ✅ Full Support |
| **Edge** | 79+ | ✅ Full Support |
| **Opera** | 47+ | ✅ Full Support |

---

## 🚀 **Deployment**

### **GitHub Pages**
```bash
# Push to main branch
git push origin main

# Enable GitHub Pages in repository settings
# Site will be available at: username.github.io/repository-name
```

### **Vercel**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### **Netlify**
```bash
# Drag and drop the project folder
# Or connect your GitHub repository
```

---

## 🤝 **Contributing**

We welcome contributions! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes**
4. **Test thoroughly**
5. **Submit a pull request**

### **Development Guidelines**
- Follow existing code style
- Add comments for complex logic
- Test on multiple browsers
- Update documentation if needed

---

## 📝 **License**

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---



---

## 🙏 **Acknowledgments**

- **David A. Huffman** - For the Huffman coding algorithm
- **Bootstrap Team** - For the UI framework
- **Open Source Community** - For inspiration and support

---



---

<div align="center">
  <p><strong>Made with ❤️ for the Open Source Community</strong></p>
  <p>If this project helps you, please give it a ⭐️</p>
</div>
