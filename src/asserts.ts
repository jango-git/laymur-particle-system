/** Small epsilon value for floating-point comparisons and minimum positive number validation. */
export const EPSILON = 1e-6;

/**
 * Validates that a value is a finite number within safe integer range.
 *
 * Checks that the value is finite (not NaN, Infinity, or -Infinity) and
 * within the safe integer range for reliable mathematical operations.
 *
 * @param value - The number to validate
 * @param subject - The name of the value for error messages
 * @throws Will throw an error if the value is not finite or exceeds safe range
 */
export function assertValidNumber(value: number, subject: string): void {
  if (!Number.isFinite(value)) {
    throw new Error(`${subject}: value must be a finite number`);
  }

  if (Math.abs(value) > Number.MAX_SAFE_INTEGER) {
    throw new Error(`${subject}: value exceeds maximum safe integer range`);
  }
}

/**
 * Validates that a value is a positive number above the epsilon threshold.
 *
 * First validates that the value is a finite number, then ensures it is
 * greater than or equal to EPSILON to avoid numerical precision issues
 * with very small positive values.
 *
 * @param value - The number to validate
 * @param subject - The name of the value for error messages
 * @throws Will throw an error if the value is invalid or not sufficiently positive
 * @see {@link assertValidNumber}
 */
export function assertValidPositiveNumber(
  value: number,
  subject: string,
): void {
  assertValidNumber(value, subject);

  if (value < EPSILON) {
    throw new Error(
      `${subject}: value must be greater than or equal to ${EPSILON}`,
    );
  }
}

/**
 * Validates that a value is a non-negative number (including zero).
 *
 * First validates that the value is a finite number, then ensures it is
 * greater than or equal to zero. Unlike assertValidPositiveNumber, this
 * function allows zero as a valid value.
 *
 * @param value - The number to validate
 * @param subject - The name of the value for error messages
 * @throws Will throw an error if the value is invalid or negative
 * @see {@link assertValidNumber}
 */
export function assertValidNonNegativeNumber(
  value: number,
  subject: string,
): void {
  assertValidNumber(value, subject);
  if (value < 0) {
    throw new Error(`${subject}: value must be greater than or equal to 0`);
  }
}
