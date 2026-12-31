(() => {
    "use strict";

    const storageKey = "mbu_knowledge_ratings";
    const subjects = {
        "data-science": { label: "Data Science", tone: "data-science" },
        "ds-core-data-science": { label: "Core Data Science", tone: "data-science" },
        "ds-visualization": { label: "Visualization", tone: "data-science" },
        "ds-machine-learning": { label: "Machine Learning", tone: "data-science" },
        "ds-artificial-intelligence": { label: "Artificial Intelligence", tone: "data-science" },
        "cloud-computing": { label: "Cloud Computing", tone: "cloud" }
    };

    function readRatings() {
        try {
            const raw = window.localStorage.getItem(storageKey);
            if (!raw) return {};
            const parsed = JSON.parse(raw);
            if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
                throw new TypeError("Saved knowledge ratings must be an object.");
            }
            return Object.fromEntries(
                Object.entries(parsed).filter(([subject, rating]) =>
                    /^[a-z0-9-]+$/i.test(subject) && Number.isInteger(rating) && rating >= 0 && rating <= 100
                )
            );
        } catch (error) {
            console.error("Could not read the saved knowledge self-ratings.", error);
            return null;
        }
    }

    function showRating(card, rating) {
        const value = card.querySelector("[data-rating-value]");
        const fill = card.querySelector("[data-rating-fill]");
        const meter = card.querySelector("[data-rating-meter]");
        const rated = Number.isInteger(rating);
        value.textContent = rated ? `${rating}%` : "Not rated";
        fill.style.width = `${rated ? rating : 0}%`;
        meter.setAttribute("aria-valuenow", rated ? String(rating) : "0");
        meter.setAttribute("aria-valuetext", rated ? `${rating}% self-rated` : "Not rated");
    }

    function render(container) {
        const subject = container.dataset.knowledgeProgress;
        const subjectInfo = subjects[subject];
        if (!subjectInfo) {
            console.error("Unknown subject for knowledge self-rating:", subject);
            container.textContent = "This subject rating is unavailable.";
            return;
        }
        const label = subjectInfo.label;

        const ratings = readRatings();
        const rating = ratings && Number.isInteger(ratings[subject]) ? ratings[subject] : null;
        const id = subject.replace(/[^a-z0-9-]/gi, "-");
        container.innerHTML = `<section class="knowledge-progress-card knowledge-${id}" aria-labelledby="knowledge-title-${id}">
            <header class="knowledge-progress-heading">
                <h3 id="knowledge-title-${id}">${label} knowledge</h3>
                <output data-rating-value>${rating === null ? "Not rated" : `${rating}%`}</output>
            </header>
            <p class="knowledge-progress-description">Your self-assessment, not a test result. Choose the percentage that best matches your current confidence.</p>
            <div class="knowledge-meter" data-rating-meter role="progressbar" aria-label="${label} self-rated knowledge" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${rating === null ? 0 : rating}" aria-valuetext="${rating === null ? "Not rated" : `${rating}% self-rated`}">
                <span data-rating-fill style="width:${rating === null ? 0 : rating}%"></span>
            </div>
            <form class="knowledge-progress-form">
                <label for="knowledge-range-${id}">Set your current rating</label>
                <div class="knowledge-range-row">
                    <input id="knowledge-range-${id}" name="rating" type="range" min="0" max="100" step="1" value="${rating === null ? 0 : rating}" aria-describedby="knowledge-scale-${id} knowledge-status-${id}">
                    <output for="knowledge-range-${id}" data-rating-preview>${rating === null ? "Not rated yet" : `${rating}%`}</output>
                </div>
                <div id="knowledge-scale-${id}" class="knowledge-scale"><span>0%</span><span>50%</span><span>100%</span></div>
                <div class="knowledge-progress-actions">
                    <button class="knowledge-save" type="submit">Save rating</button>
                    <button class="knowledge-clear" type="button">Clear</button>
                </div>
                <p id="knowledge-status-${id}" class="knowledge-status" role="status" aria-live="polite">${ratings === null ? "Saved ratings could not be read; they have not been changed." : ""}</p>
            </form>
        </section>`;

        const card = container.querySelector(".knowledge-progress-card");
        card.classList.add(`knowledge-${subjectInfo.tone}`);
        const form = card.querySelector(".knowledge-progress-form");
        const slider = form.querySelector('input[type="range"]');
        const preview = form.querySelector("[data-rating-preview]");
        const status = form.querySelector(".knowledge-status");

        slider.addEventListener("input", () => {
            preview.textContent = `${slider.value}% (unsaved)`;
            status.textContent = "";
        });

        form.addEventListener("submit", (event) => {
            event.preventDefault();
            const nextRatings = readRatings();
            if (!nextRatings) {
                status.textContent = "Saved ratings could not be read, so this change was not saved.";
                return;
            }
            const nextRating = Number(slider.value);
            nextRatings[subject] = nextRating;
            try {
                window.localStorage.setItem(storageKey, JSON.stringify(nextRatings));
                showRating(card, nextRating);
                preview.textContent = `${nextRating}%`;
                status.textContent = "Rating saved in this browser.";
            } catch (error) {
                console.error("Could not save the knowledge self-rating.", error);
                status.textContent = "The rating could not be saved in this browser.";
            }
        });

        form.querySelector(".knowledge-clear").addEventListener("click", () => {
            const nextRatings = readRatings();
            if (!nextRatings) {
                status.textContent = "Saved ratings could not be read, so no change was made.";
                return;
            }
            delete nextRatings[subject];
            try {
                if (Object.keys(nextRatings).length) {
                    window.localStorage.setItem(storageKey, JSON.stringify(nextRatings));
                } else {
                    window.localStorage.removeItem(storageKey);
                }
                slider.value = "0";
                showRating(card, null);
                preview.textContent = "Not rated yet";
                status.textContent = "Rating cleared.";
            } catch (error) {
                console.error("Could not clear the knowledge self-rating.", error);
                status.textContent = "The rating could not be cleared in this browser.";
            }
        });
    }

    window.mbuKnowledgeProgress = { render };

    function renderExistingContainers() {
        document.querySelectorAll("[data-knowledge-progress]").forEach(render);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", renderExistingContainers, { once: true });
    } else {
        renderExistingContainers();
    }
})();
