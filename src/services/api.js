/**
 * API Service for communicating with Flask backend
 */

const API_BASE_URL = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '')

/**
 * Send a message to the chatbot
 * @param {string} message - User message
 * @returns {Promise<Object>} - API response
 */
export const sendMessage = async (message) => {
    const response = await fetch(`${API_BASE_URL}/chat`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message }),
    })

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
    }

    return response.json()
}

/**
 * Get list of available intents
 * @returns {Promise<Object>} - List of intents
 */
export const getIntents = async () => {
    const response = await fetch(`${API_BASE_URL}/intents`)

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
    }

    return response.json()
}

/**
 * Check API health status
 * @returns {Promise<Object>} - Health status
 */
export const checkHealth = async () => {
    const response = await fetch(`${API_BASE_URL}/health`)

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
    }

    return response.json()
}

/**
 * Trigger model retraining
 * @param {string} classifier - Classifier type
 * @returns {Promise<Object>} - Training result
 */
export const trainModel = async (classifier = 'logistic') => {
    const response = await fetch(`${API_BASE_URL}/train?classifier=${classifier}`, {
        method: 'POST',
    })

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
    }

    return response.json()
}
