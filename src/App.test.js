// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders ChainConsensusKit title', () => {
    render(<App />);
    const titleElement = screen.getByText(/ChainConsensusKit/i);
    expect(titleElement).toBeInTheDocument();
});
