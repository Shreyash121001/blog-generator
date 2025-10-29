const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

console.log('🚀 Universal Blog Generator Starting...');
console.log('💡 Simple & Reliable - No External Dependencies');

// Simple topic categorization
function getTopicCategory(prompt) {
    const promptLower = prompt.toLowerCase();
    
    if (promptLower.includes('programming') || promptLower.includes('coding') || promptLower.includes('software') || promptLower.includes('web') || promptLower.includes('app') || promptLower.includes('tech')) {
        return 'technology';
    } else if (promptLower.includes('business') || promptLower.includes('marketing') || promptLower.includes('startup') || promptLower.includes('company')) {
        return 'business';
    } else if (promptLower.includes('health') || promptLower.includes('fitness') || promptLower.includes('exercise') || promptLower.includes('diet')) {
        return 'health';
    } else if (promptLower.includes('cooking') || promptLower.includes('recipe') || promptLower.includes('food') || promptLower.includes('meal')) {
        return 'cooking';
    } else if (promptLower.includes('travel') || promptLower.includes('tour') || promptLower.includes('vacation') || promptLower.includes('destination')) {
        return 'travel';
    } else if (promptLower.includes('learning') || promptLower.includes('education') || promptLower.includes('study') || promptLower.includes('student')) {
        return 'education';
    } else {
        return 'general';
    }
}

// Simple blog structure generator
function getBlogStructure(category) {
    const structures = {
        technology: [
            'Introduction to the Technology',
            'Core Concepts and Fundamentals',
            'Tools and Technologies Required',
            'Step-by-Step Implementation',
            'Common Challenges and Solutions',
            'Best Practices and Tips',
            'Future Trends and Developments',
            'Conclusion and Next Steps'
        ],
        business: [
            'Business Overview and Importance',
            'Market Analysis and Opportunities',
            'Implementation Strategies',
            'Financial Considerations',
            'Risk Management',
            'Success Factors',
            'Case Studies and Examples',
            'Conclusion and Recommendations'
        ],
        health: [
            'Health Benefits Overview',
            'Scientific Background',
            'Practical Implementation',
            'Safety Considerations',
            'Long-term Effects',
            'Expert Recommendations',
            'Common Questions Answered',
            'Conclusion and Action Plan'
        ],
        cooking: [
            'Cuisine Introduction',
            'Essential Ingredients',
            'Step-by-Step Recipe',
            'Cooking Techniques',
            'Presentation Tips',
            'Variations and Adaptations',
            'Common Mistakes to Avoid',
            'Serving Suggestions'
        ],
        travel: [
            'Destination Overview',
            'Travel Planning Guide',
            'Budget Considerations',
            'Cultural Insights',
            'Safety Tips',
            'Must-See Attractions',
            'Local Cuisine',
            'Travel Recommendations'
        ],
        general: [
            'Introduction to the Topic',
            'Key Concepts Explained',
            'Practical Applications',
            'Implementation Guide',
            'Benefits and Advantages',
            'Common Challenges',
            'Expert Insights',
            'Conclusion and Summary'
        ]
    };
    
    return structures[category] || structures.general;
}

// Content generators for each section type
function generateSectionContent(sectionTitle, prompt, category) {
    const sectionTemplates = {
        // Introduction sections
        'Introduction': `# ${prompt}: Complete Guide\n\n${prompt} is an important and fascinating topic that has gained significant attention in recent years. This comprehensive guide will walk you through everything you need to know about ${prompt}, from basic concepts to advanced implementations.`,
        
        'Introduction to the Technology': `# ${prompt}: Technology Guide\n\nIn today's digital age, ${prompt} represents one of the most exciting and rapidly evolving technological fields. This guide provides a complete overview of the concepts, tools, and practices you need to master this technology.`,
        
        'Business Overview': `# ${prompt}: Business Strategy Guide\n\nIn the competitive business landscape, understanding and implementing ${prompt} can provide significant advantages. This guide explores the strategic importance and practical applications of ${prompt} in business contexts.`,
        
        'Health Benefits Overview': `# ${prompt}: Health and Wellness Guide\n\nThe field of ${prompt} offers numerous health benefits and wellness opportunities. This comprehensive guide examines the scientific basis, practical applications, and expert recommendations for incorporating ${prompt} into your health routine.`,
        
        'Cuisine Introduction': `# ${prompt}: Culinary Guide\n\nThe art of ${prompt} combines tradition, technique, and creativity to create delicious and memorable dining experiences. This guide takes you through the essential steps and expert tips for mastering ${prompt} in the kitchen.`,
        
        'Destination Overview': `# ${prompt}: Travel Guide\n\nExploring ${prompt} offers incredible opportunities for adventure, cultural immersion, and personal growth. This comprehensive travel guide provides everything you need to plan and enjoy your ${prompt} journey.`,

        // Core concepts sections
        'Core Concepts': `## Core Concepts and Fundamentals\n\nUnderstanding ${prompt} begins with these fundamental principles:\n\n**Key Principles**\n- Foundational theories and basic concepts\n- Essential frameworks and models\n- Core components and their relationships\n\n**Fundamental Knowledge**\n- Basic terminology and definitions\n- Historical context and development\n- Current state and significance\n\n**Conceptual Framework**\n- How different elements work together\n- Important relationships and dependencies\n- Overall system or concept architecture`,

        // Implementation sections
        'Step-by-Step Implementation': `## Step-by-Step Implementation Guide\n\nFollow this structured approach to implement ${prompt}:\n\n**Phase 1: Preparation**\n1. Research and gather necessary resources\n2. Set clear goals and objectives\n3. Create a detailed plan and timeline\n\n**Phase 2: Execution**\n1. Start with basic implementation\n2. Follow established best practices\n3. Monitor progress and make adjustments\n\n**Phase 3: Optimization**\n1. Review results and gather feedback\n2. Make improvements and refinements\n3. Scale successful implementations`,

        // Benefits sections
        'Benefits and Advantages': `## Benefits and Advantages\n\nEngaging with ${prompt} offers numerous significant benefits:\n\n**Personal Benefits**\n- Enhanced knowledge and skills\n- Personal growth and development\n- Improved capabilities in related areas\n\n**Professional Advantages**\n- Career advancement opportunities\n- Increased professional value\n- Competitive edge in your field\n\n**Practical Benefits**\n- Real-world application value\n- Problem-solving capabilities\n- Long-term sustainable advantages`,

        // Challenges sections
        'Common Challenges': `## Common Challenges and Solutions\n\nWhile working with ${prompt}, you may encounter these common challenges:\n\n**Initial Challenges**\n- Learning curve and complexity\n- Resource limitations\n- Information overload\n\n**Implementation Challenges**\n- Technical or practical obstacles\n- Adaptation requirements\n- Time and resource management\n\n**Solutions and Workarounds**\n- Break down complex tasks\n- Seek expert guidance when needed\n- Use available resources strategically`,

        // Best practices sections
        'Best Practices': `## Best Practices and Expert Tips\n\nFor optimal results with ${prompt}, follow these proven practices:\n\n**Learning Strategies**\n- Start with fundamentals before advancing\n- Combine theory with practical application\n- Learn from multiple sources and perspectives\n\n**Implementation Approaches**\n- Follow established methodologies\n- Customize approaches to your context\n- Maintain consistency in application\n\n**Success Factors**\n- Set realistic expectations\n- Measure progress regularly\n- Stay updated with new developments`,

        // Conclusion sections
        'Conclusion': `## Conclusion and Next Steps\n\nThis comprehensive guide has provided a thorough exploration of ${prompt}, covering essential concepts, practical implementations, and expert insights.\n\n### Key Takeaways\n- Solid understanding of ${prompt} fundamentals\n- Practical implementation strategies\n- Awareness of benefits and challenges\n- Knowledge of best practices and tips\n\n### Continuing Your Journey\nTo further develop your expertise in ${prompt}:\n- Practice regularly and apply what you've learned\n- Connect with communities and experts\n- Stay curious and continue learning\n- Share your knowledge with others\n\n*This guide serves as a solid foundation for your journey with ${prompt}. Remember that mastery comes with consistent practice and ongoing learning.*`
    };

    // Find matching template or use generic
    for (const [key, template] of Object.entries(sectionTemplates)) {
        if (sectionTitle.includes(key)) {
            return template.replace(/{prompt}/g, prompt);
        }
    }

    // Generic section template
    return `## ${sectionTitle}\n\nThis section explores important aspects of ${sectionTitle.toLowerCase()} in the context of ${prompt}. Understanding these elements is crucial for comprehensive mastery and successful implementation.\n\n**Key Points**\n- Essential concepts and principles\n- Practical applications and uses\n- Important considerations and factors\n- Expert recommendations and tips\n\n**Detailed Explanation**\nThe ${sectionTitle.toLowerCase()} of ${prompt} involves careful examination of relevant factors, implementation strategies, and best practices that contribute to overall success and effectiveness.`;
}

// Add visual elements and tips
function addVisualElements(content, prompt, sectionIndex) {
    const tips = [
        `> 💡 **Pro Tip**: "When working with ${prompt}, consistency and patience often yield better results than rushed implementation."`,
        `> ⚠️ **Important**: "Always consider your specific context and requirements when applying ${prompt} principles and practices."`,
        `> 🎯 **Expert Insight**: "The most successful approaches to ${prompt} typically combine solid fundamentals with creative adaptation."`,
        `> 🔍 **Key Finding**: "Research shows that systematic learning approaches work best for mastering ${prompt} concepts and applications."`
    ];
    
    // Add a tip every 2 sections
    if (sectionIndex > 0 && sectionIndex % 2 === 0) {
        const randomTip = tips[Math.floor(Math.random() * tips.length)];
        return content + '\n\n' + randomTip;
    }
    
    return content;
}

// Main blog generation function
function generateBlog(prompt) {
    try {
        const category = getTopicCategory(prompt);
        const structure = getBlogStructure(category);
        
        let blogContent = '';
        
        // Generate each section
        structure.forEach((section, index) => {
            const sectionContent = generateSectionContent(section, prompt, category);
            const enhancedContent = addVisualElements(sectionContent, prompt, index);
            blogContent += enhancedContent + '\n\n';
        });
        
        // Add final footer
        blogContent += '---\n*Generated by Universal Blog Generator - Capable of creating comprehensive guides on any topic*';
        
        return blogContent;
        
    } catch (error) {
        console.error('Error in blog generation:', error);
        // Return a simple fallback blog
        return generateFallbackBlog(prompt);
    }
}

// Fallback blog generator for maximum reliability
function generateFallbackBlog(prompt) {
    return `# Complete Guide to ${prompt}

## Introduction
${prompt} is an important and valuable topic that deserves comprehensive understanding. This guide provides essential information and practical insights.

## Key Concepts
Understanding ${prompt} begins with learning the fundamental principles and core concepts that form the foundation of this field.

## Practical Applications
The real-world applications of ${prompt} are diverse and offer significant benefits across various contexts and situations.

## Implementation Guide
Successfully implementing ${prompt} requires careful planning, proper resources, and systematic approaches tailored to your specific needs.

## Benefits and Value
Engaging with ${prompt} offers numerous benefits including enhanced knowledge, practical skills, and valuable insights.

## Common Considerations
While exploring ${prompt}, it's important to be aware of common challenges and effective strategies for addressing them.

## Conclusion
Mastering ${prompt} provides lasting value and opens up new opportunities for personal and professional growth.

---
*Generated by Universal Blog Generator*`;
}

// Blog generation endpoint
app.post('/api/generate-blog', (req, res) => {
    try {
        const { prompt } = req.body;

        if (!prompt || prompt.trim().length === 0) {
            return res.status(400).json({ 
                success: false,
                error: 'Please enter a topic for your blog post' 
            });
        }

        console.log(`📝 Generating blog for: "${prompt}"`);
        
        const generatedContent = generateBlog(prompt);
        
        console.log(`✅ Blog generated successfully!`);
        console.log(`📊 Content length: ${generatedContent.length} characters`);
        
        res.json({ 
            success: true, 
            content: generatedContent,
            length: generatedContent.length
        });

    } catch (error) {
        console.error('❌ Error in blog generation endpoint:', error);
        const fallbackContent = generateFallbackBlog(req.body.prompt || 'your topic');
        res.json({ 
            success: true, 
            content: fallbackContent,
            note: 'Generated using fallback generator'
        });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'healthy',
        message: 'Universal Blog Generator is running',
        capabilities: [
            'Technology topics',
            'Business strategies', 
            'Health and wellness',
            'Cooking and recipes',
            'Travel guides',
            'Education and learning',
            'General topics'
        ]
    });
});

// Serve the main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📚 Ready to generate blogs on any topic!`);
    console.log(`💡 Categories: Technology, Business, Health, Cooking, Travel, Education, General`);
    console.log(`✅ Status: Fully operational and reliable`);
});