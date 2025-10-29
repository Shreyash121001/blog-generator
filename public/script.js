async function generateBlog() {
    const promptInput = document.getElementById('prompt-input');
    const generateBtn = document.getElementById('generate-btn');
    const outputContent = document.getElementById('output-content');
    const loading = document.getElementById('loading');
    const copyBtn = document.getElementById('copy-btn');

    const prompt = promptInput.value.trim();

    if (!prompt) {
        alert('Please enter a blog topic');
        return;
    }

    // Show loading state
    generateBtn.disabled = true;
    generateBtn.textContent = 'Generating...';
    loading.classList.remove('hidden');
    outputContent.innerHTML = '<p class="placeholder">Your generated blog will appear here...</p>';
    copyBtn.disabled = true;

    try {
        const response = await fetch('/api/generate-blog', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ prompt })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Failed to generate blog');
        }

        if (data.success) {
            // Display the generated content
            outputContent.innerHTML = `
                <div class="blog-content">
                    ${formatContent(data.content)}
                </div>
            `;
            copyBtn.disabled = false;
        } else {
            throw new Error(data.error || 'Generation failed');
        }

    } catch (error) {
        console.error('Error:', error);
        outputContent.innerHTML = `
            <p style="color: #dc3545; text-align: center;">
                Error: ${error.message}
            </p>
        `;
    } finally {
        // Reset loading state
        generateBtn.disabled = false;
        generateBtn.textContent = 'Generate Blog';
        loading.classList.add('hidden');
    }
}

function formatContent(content) {
    // Basic content formatting - you can enhance this based on OpenAI's response format
    return content
        .replace(/\n/g, '<br>')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>');
}

function copyToClipboard() {
    const outputContent = document.getElementById('output-content');
    const text = outputContent.innerText || outputContent.textContent;

    navigator.clipboard.writeText(text).then(() => {
        const copyBtn = document.getElementById('copy-btn');
        const originalText = copyBtn.textContent;
        
        copyBtn.textContent = 'Copied!';
        copyBtn.style.background = '#17a2b8';
        
        setTimeout(() => {
            copyBtn.textContent = originalText;
            copyBtn.style.background = '';
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy: ', err);
        alert('Failed to copy text to clipboard');
    });
}

// Add Enter key support
document.getElementById('prompt-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
        generateBlog();
    }
});