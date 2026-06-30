"use client";
import nlp from 'compromise';

export function analyzePageReadability(text: string) {
    const doc = nlp(text);
    const sentences = doc.sentences();
    const totalSentencesCount = sentences.length;

    // 1. Max Sentence Length (by word count)
    let maxSentenceLength = 0;
    sentences.forEach((s) => {
        const wordCount = s.wordCount();
        if (wordCount > maxSentenceLength) {
            maxSentenceLength = wordCount;
        }
    });

    // 2. Pure Passive Voice Matcher
    // Matches: "was caught", "is being opened", "were quickly broken"
    // #Copula matches: is, am, are, was, were, been, being
    // #Adverb? matches an optional middle adverb (e.g. "was quickly caught")
    const passiveMatches = doc.match('#Copula #Adverb? #PastParticiple');
    const passiveVoiceCount = passiveMatches.length;

    // 3. Negation Density
    const negationCount = doc.match('#Negative').length;
    const totalWordsCount = doc.wordCount() || 1;
    const negationDensity = (negationCount / totalWordsCount) * 100;

    // 4. Pronoun to Noun Ratio
    const pronounCount = doc.pronouns().length;
    const nounCount = doc.nouns().length || 1;
    const pronounNounRatio = pronounCount / nounCount;

    return {
        totalSentences: totalSentencesCount,
        totalWords: totalWordsCount,
        maxSentenceLength,
        passiveVoiceCount,
        negationDensity: parseFloat(negationDensity.toFixed(2)),
        pronounNounRatio: parseFloat(pronounNounRatio.toFixed(2)),
    };
}
