import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from '../App';
import "@testing-library/jest-dom"

// Mock alert and prompt
beforeAll(() => {
  jest.spyOn(window, 'alert').mockImplementation(() => {});
  jest.spyOn(window, 'prompt').mockImplementation(() => 'TestUser');
});

// Global fetch mock for all tests
beforeEach(() => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve([]),
    })
  );
});

// Test 1: ReactAppLoadsWithTaskBoard
test('ReactAppLoadsWithTaskBoard', async () => {
  render(<App />);
  const heading = await screen.findByText(/Available Volunteer Tasks/i);
  expect(heading).toBeInTheDocument();
});

// Test 2: NavigateToPostTaskForm
test('NavigateToPostTaskForm', () => {
  render(<App />);
  fireEvent.click(screen.getAllByText(/Post Task/i)[0]);
  expect(screen.getByText(/Post a New Volunteer Task/i)).toBeInTheDocument();
});

// Test 3: SubmitPostTaskForm
test('SubmitPostTaskForm', async () => {
  fetch.mockResolvedValueOnce({ json: async () => ({}) });
  render(<App />);
  fireEvent.click(screen.getAllByText(/Post Task/i)[0]);

  fireEvent.change(screen.getByPlaceholderText(/NGO Admin Name/i), {
    target: { value: 'GreenNGO' },
  });
  fireEvent.change(screen.getByPlaceholderText(/Task Title/i), {
    target: { value: 'Beach Cleanup' },
  });
  fireEvent.change(screen.getByPlaceholderText(/Task Description/i), {
    target: { value: 'Clean the beach' },
  });
  fireEvent.click(screen.getByRole('button', { name: /Post Task/i }));

  await waitFor(() => {
    expect(window.alert).toHaveBeenCalledWith('Task Posted!');
  });
});

// Test 4: NavigateToBadgeDashboard
test('NavigateToBadgeDashboard', () => {
  render(<App />);
  fireEvent.click(screen.getByText(/My Badges/i));
  expect(screen.getByText(/Your Volunteering Badges/i)).toBeInTheDocument();
});

// Test 5: LoadContributionsList
test('LoadContributionsList', async () => {
  fetch.mockResolvedValueOnce({
    json: async () => [{ id: 1, title: 'Tree Planting', status: 'Completed' }],
  });

  render(<App />);
  fireEvent.click(screen.getByText(/My Badges/i));
  fireEvent.change(screen.getByPlaceholderText(/Enter your name/i), {
    target: { value: 'Alice' },
  });
  fireEvent.click(screen.getByText(/Load/i));

  const badge = await screen.findByText(/Tree Planting — Completed/i);
  expect(badge).toBeInTheDocument();
});

// Test 6: BadgeDashboardEmptyState
test('BadgeDashboardEmptyState', async () => {
  fetch.mockResolvedValueOnce({ json: async () => [] });

  render(<App />);
  fireEvent.click(screen.getByText(/My Badges/i));
  fireEvent.change(screen.getByPlaceholderText(/Enter your name/i), {
    target: { value: 'Unknown' },
  });
  fireEvent.click(screen.getByText(/Load/i));

  await waitFor(() => {
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
  });
});

// Test 7: PreventEmptyTaskSubmission
test('PreventEmptyTaskSubmission', async () => {
  render(<App />);
  fireEvent.click(screen.getAllByText(/Post Task/i)[0]);
  fireEvent.click(screen.getByRole('button', { name: /Post Task/i }));

  expect(window.alert).not.toHaveBeenCalledWith('Task Posted!');
});

// Test 8: ApplicationFormFieldsExist
test('ApplicationFormFieldsExist', () => {
  render(<App />);
  fireEvent.click(screen.getAllByText(/Post Task/i)[0]);
  expect(screen.getByPlaceholderText(/NGO Admin Name/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/Task Title/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/Task Description/i)).toBeInTheDocument();
});

// Test 9: BadgeListShowsMultipleBadges
test('BadgeListShowsMultipleBadges', async () => {
  fetch.mockResolvedValueOnce({
    json: async () => [
      { id: 1, title: 'Food Drive', status: 'Completed' },
      { id: 2, title: 'Park Cleaning', status: 'Completed' },
    ],
  });

  render(<App />);
  fireEvent.click(screen.getByText(/My Badges/i));
  fireEvent.change(screen.getByPlaceholderText(/Enter your name/i), {
    target: { value: 'Sam' },
  });
  fireEvent.click(screen.getByText(/Load/i));

  const badges = await screen.findAllByRole('listitem');
  expect(badges.length).toBe(2);
});

// Test 10: TaskBoardNavigationLinksExist
test('TaskBoardNavigationLinksExist', () => {
  render(<App />);
  expect(screen.getAllByText(/Post Task/i)[0]).toBeInTheDocument();
  expect(screen.getByText(/My Badges/i)).toBeInTheDocument();
});
