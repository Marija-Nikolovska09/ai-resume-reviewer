export function analyzeResume(text) {

    // List of skills the "AI" can detect
    const skills = [
        "react",
        "vue",
        "angular",
        "javascript",
        "typescript",
        "php",
        "laravel",
        "node",
        "express",
        "mysql",
        "postgresql",
        "mongodb",
        "docker",
        "git",
        "aws",
        "azure",
        "python",
        "java",
        "c#",
        "rest",
        "graphql",
        "html",
        "css",
        "tailwind",
        "bootstrap"
    ];

    // Find which skills exist in the resume
    const foundSkills = skills.filter(skill =>
        text.toLowerCase().includes(skill)
    );

    const recommended = [
        "typescript",
        "docker",
        "testing",
        "aws"
    ];

    const missing = recommended.filter(
        skill => !foundSkills.includes(skill)
    );

    const score = Math.min(
        98,
        55 + foundSkills.length * 3
    );

    const ats = Math.min(
        99,
        65 + foundSkills.length * 2
    );

    const strengths =
        foundSkills.length > 0
            ? foundSkills.map(skill => `${skill.toUpperCase()} experience`)
            : ["Well-structured resume"];

    return {
        score,
        ats,
        strengths,
        missing,
        suggestions: [
            "Add measurable achievements.",
            "Include a GitHub portfolio link.",
            "Describe your project impact with numbers."
        ],
        summary: `Your resume demonstrates experience with ${foundSkills.join(", ") || "several technologies"}. Adding ${missing.join(", ")} could improve ATS compatibility and strengthen your application.`
    };
}