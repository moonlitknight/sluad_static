

let messageIndex = 0;
/*
 * After updating bubbleContent, run:...
 cp public/js/helpers.js dist/js/helpers.js ;./P
*/
const bubbleContent = ['Click here to ask me anything',
  '2024 IS filing 2025-07-31',
  '2025 IS payment on account 2025-09-30',
  'Q4 & 2H IGI 2026-01-31',
  'FY2025 accounts prep 2026-06-30',
  'Q2 & 1H IGI 2026-07-31',
  '2025 IS filing 2026-07-31',
];

/**
  * Look for a date in the form of "YYYY-MM-DD" within content
  * Replace the date with the number of days between today and the date. For example, if today is 2024-10-31 and the date is 2024-11-01, the number of days between them will be 1.
 */
function formatBubbleContent(content) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return content.replace(/\d{4}-\d{2}-\d{2}/g, (match) => {
    const date = new Date(match);
    date.setHours(0, 0, 0, 0);
    const timeDiff = date.getTime() - today.getTime();
    const daysDiff = Math.round(timeDiff / (1000 * 3600 * 24));
    if (daysDiff === 0) {
      return 'is due today!';
    }
    if (daysDiff === 1) {
      return 'is due tomorrow';
    }
    if (daysDiff < 0) {
      return 'is overdue';
    }
    return "is due in " + daysDiff.toString() + " days";
  });
}
function updateDivPosition() {
  const bubblediv = document.getElementById('bubblediv');
  if (bubblediv) {
    bubblediv.innerHTML = formatBubbleContent(bubbleContent[messageIndex]);
    messageIndex = (messageIndex + 1) % bubbleContent.length;
  }

  const heroImg = document.querySelector('.hero__img');

  if (heroImg) {
    // Get the position of the image relative to the viewport
    const imgRect = heroImg.getBoundingClientRect();

    // Calculate the position for the bubblediv (150px from the image's top-left corner)
    const topPosition = window.scrollY + imgRect.top + -50;
    const leftPosition = window.scrollX + imgRect.left + 50;

    // Set the position of bubblediv
    bubblediv.style.top = `${topPosition}px`;
    bubblediv.style.left = `${leftPosition}px`;
    bubblediv.style.visibility = 'visible';
  }

}
// Update the position initially
setTimeout(updateDivPosition, 3000);
setInterval(updateDivPosition, 12000);

// Add an event listener to update the position when the window is scrolled or resized
window.addEventListener('scroll', updateDivPosition);
window.addEventListener('resize', updateDivPosition);
