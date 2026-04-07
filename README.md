# samdesk-application
This repository contains a programmatic solution for the Day 2: Red-Nosed Reports challenge from Advent of Code.

I have structured this solution using a clean, functional JavaScript approach that prioritizes readability and adherence to strict safety constraints.

🛠️ The Safety Logic:
The engineers at the Red-Nosed reactor require an analysis of "reports" (lines of numerical data) to determine which are safe for the fusion/fission plant. My implementation validates each report based on two critical reactor safety rules:
Rule 1: Monotonicity – The levels must be either consistently increasing or consistently decreasing throughout the entire report.
Rule 2: Gradual Change – Any two adjacent levels must have a difference of at least 1 and at most 3.

💻 How the Code Works:
The solution processes the raw reactor data through a specialized pipeline:
1. Data Normalization: The input string is split by newlines to isolate individual reports. Each report is then converted into an array of integers using standard mapping techniques.
2. Difference Mapping: Instead of checking values directly, the logic calculates the delta between each adjacent level. This creates a "difference array" that makes it easier to verify both safety rules at once.
3. Constraint Validation: The isSafe function performs a two-pass check on the difference array:Range Check: It uses .every() to ensure every absolute difference falls within the $1 \le |\Delta| \le 3$ threshold.
4. Direction Check: It verifies if all differences are positive (increasing) or all are negative (decreasing).

📊 Example Results
Based on the reactor's example data, the script correctly identifies 2 safe reports:
7 6 4 2 1: Safe (consistent decrease of 1 or 2).
1 3 6 7 9: Safe (consistent increase of 1, 2, or 3).
Other reports are flagged as Unsafe due to volatile jumps (e.g., a jump of 5) or switching directions (e.g., increasing then decreasing).

🚀 Usage To run the analysis:
Paste your reactor data into the input variable.
Execute the script in any Node.js environment or browser console.
The console will output the total number of safe reports ready for the Historians' review.
