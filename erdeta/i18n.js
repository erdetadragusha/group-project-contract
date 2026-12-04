async function loadPageTranslations(page) {
    const languages = ["en", "hr", "sq"];

    const entries = await Promise.all(
        languages.map(async function (language) {
            const response = await fetch(
                "./locales/" + language + ".json"
            );

            if (!response.ok) {
                throw new Error(
                    "Could not load " + language + " translations."
                );
            }

            const translations = await response.json();

            if (!translations[page]) {
                throw new Error(
                    "Missing translations for " + page
                );
            }

            return [
                language,
                { translation: translations[page] }
            ];
        })
    );

    return Object.fromEntries(entries);
}
