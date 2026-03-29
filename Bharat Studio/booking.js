/**
 * BHARAT STUDIO - Booking JS
 * 
 * Handles multi-step form logic and WhatsApp integration.
 */

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('multi-step-booking');
    const steps = document.querySelectorAll('.form-step');
    const indicatorSteps = document.querySelectorAll('.step');
    const summaryCard = document.getElementById('booking-summary');

    let currentStep = 1;
    initCustomSelect();

    // Navigation Buttons
    const btnNext1 = document.getElementById('next-1');
    const btnNext2 = document.getElementById('next-2');
    const btnPrev2 = document.getElementById('prev-2');
    const btnPrev3 = document.getElementById('prev-3');

    // Custom Premium Dropdown Logic
    function initCustomSelect() {
        const customSelect = document.getElementById('custom-event-select');
        if (!customSelect) return;

        const trigger = customSelect.querySelector('.select-trigger');
        const options = customSelect.querySelectorAll('.custom-option');
        const hiddenInput = document.getElementById('event-type');

        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            customSelect.classList.toggle('active');
        });

        options.forEach(option => {
            option.addEventListener('click', () => {
                const value = option.getAttribute('data-value');
                const text = option.textContent;

                // Update UI
                trigger.textContent = text;
                hiddenInput.value = value;
                
                // Clear validation error if any
                trigger.style.borderColor = 'rgba(255, 255, 255, 0.1)';

                // Mark selected
                options.forEach(opt => opt.classList.remove('selected'));
                option.classList.add('selected');

                // Close dropdown
                customSelect.classList.remove('active');
            });
        });

        // Close when clicking outside
        document.addEventListener('click', () => {
            customSelect.classList.remove('active');
        });
    }

    // Navigation Buttons and other logic follows...

    // Step 1 -> 2
    btnNext1.addEventListener('click', () => {
        if (validateStep(1)) {
            goToStep(2);
        }
    });

    // Step 2 -> 3
    btnNext2.addEventListener('click', () => {
        if (validateStep(2)) {
            populateSummary();
            goToStep(3);
        }
    });

    // Back to 1
    btnPrev2.addEventListener('click', () => goToStep(1));

    // Back to 2
    btnPrev3.addEventListener('click', () => goToStep(2));

    // Functions
    function goToStep(stepNumber) {
        steps.forEach(step => step.classList.remove('active'));
        indicatorSteps.forEach(ind => {
            const indStep = parseInt(ind.getAttribute('data-step'));
            ind.classList.remove('active');
            if (indStep < stepNumber) ind.classList.add('completed');
            else ind.classList.remove('completed');
            
            if (indStep === stepNumber) ind.classList.add('active');
        });

        document.getElementById(`step-${stepNumber}`).classList.add('active');
        currentStep = stepNumber;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function validateStep(stepNumber) {
        const inputs = document.querySelectorAll(`#step-${stepNumber} [required]`);
        let valid = true;
        inputs.forEach(input => {
            if (!input.value) {
                if (input.type === 'hidden' && input.parentElement.classList.contains('custom-select')) {
                    input.parentElement.querySelector('.select-trigger').style.borderColor = 'var(--color-accent-red)';
                } else {
                    input.style.borderColor = 'var(--color-accent-red)';
                }
                valid = false;
            } else {
                if (input.type === 'hidden' && input.parentElement.classList.contains('custom-select')) {
                    input.parentElement.querySelector('.select-trigger').style.borderColor = 'rgba(255, 255, 255, 0.1)';
                } else {
                    input.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                }
            }
        });
        return valid;
    }

    function populateSummary() {
        const eventType = document.getElementById('event-type').value;
        const eventDate = document.getElementById('event-date').value;
        const eventLocation = document.getElementById('event-location').value;
        const clientName = document.getElementById('client-name').value;
        const clientPhone = document.getElementById('client-phone').value;

        summaryCard.innerHTML = `
            <div style="padding: 1.5rem; line-height: 1.6;">
                <p><strong>Event:</strong> ${eventType}</p>
                <p><strong>Date:</strong> ${eventDate}</p>
                <p><strong>Location:</strong> ${eventLocation}</p>
                <p><strong>Client:</strong> ${clientName}</p>
                <p><strong>Contact:</strong> ${clientPhone}</p>
            </div>
        `;
    }

    // Handle Submission via WhatsApp
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const eventType = document.getElementById('event-type').value;
        const eventDate = document.getElementById('event-date').value;
        const eventLocation = document.getElementById('event-location').value;
        const clientName = document.getElementById('client-name').value;
        const clientPhone = document.getElementById('client-phone').value;
        const clientEmail = document.getElementById('client-email').value;
        const clientMessage = document.getElementById('client-message').value;

        const whatsappNum = "917790060068"; // International format for BHARAT STUDIO
        const text = encodeURIComponent(
            `*New Booking Inquiry - BHARAT STUDIO*\n\n` +
            `*Service:* ${eventType}\n` +
            `*Date:* ${eventDate}\n` +
            `*Location:* ${eventLocation}\n\n` +
            `*Client Info:*\n` +
            `- Name: ${clientName}\n` +
            `- Phone: ${clientPhone}\n` +
            `- Email: ${clientEmail}\n\n` +
            `*Message:* ${clientMessage}`
        );

        // Success message and transition
        document.getElementById('step-3').classList.remove('active');
        document.getElementById('success-step').classList.add('active');
        indicatorSteps.forEach(ind => ind.classList.add('completed'));

        // Open WhatsApp after a short delay
        setTimeout(() => {
            window.open(`https://wa.me/${whatsappNum}?text=${text}`, '_blank');
        }, 1500);
    });
});
