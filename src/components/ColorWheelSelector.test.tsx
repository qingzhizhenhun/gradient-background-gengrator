import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ColorWheelSelector } from './ColorWheelSelector';

describe('ColorWheelSelector', () => {
  const mockOnColorsChange = jest.fn();
  
  beforeEach(() => {
    mockOnColorsChange.mockClear();
  });

  test('renders in free mode by default', () => {
    render(
      <ColorWheelSelector 
        colors={['#FF0000', '#00FF00']} 
        onColorsChange={mockOnColorsChange} 
      />
    );
    
    expect(screen.getByText('Free')).toBeInTheDocument();
    expect(screen.getByText('Recommended')).toBeInTheDocument();
    expect(screen.getByText('Color 1')).toBeInTheDocument();
    expect(screen.getByText('Color 2')).toBeInTheDocument();
  });

  test('switches to recommended mode', () => {
    render(
      <ColorWheelSelector 
        colors={['#FF0000', '#00FF00']} 
        onColorsChange={mockOnColorsChange} 
      />
    );
    
    fireEvent.click(screen.getByText('Recommended'));
    expect(screen.getByText('Base Color')).toBeInTheDocument();
    expect(screen.getByText('Recommended Colors')).toBeInTheDocument();
  });

  test('adds a new color in free mode', () => {
    render(
      <ColorWheelSelector 
        colors={['#FF0000']} 
        onColorsChange={mockOnColorsChange} 
      />
    );
    
    fireEvent.click(screen.getByText('+ Add Color'));
    expect(mockOnColorsChange).toHaveBeenCalledWith(['#FF0000', '#000000']);
  });

  test('removes a color in free mode', () => {
    render(
      <ColorWheelSelector 
        colors={['#FF0000', '#00FF00']} 
        onColorsChange={mockOnColorsChange} 
      />
    );
    
    const removeButtons = screen.getAllByText('×');
    fireEvent.click(removeButtons[0]);
    expect(mockOnColorsChange).toHaveBeenCalledWith(['#00FF00']);
  });

  test('selects a recommended color', () => {
    render(
      <ColorWheelSelector 
        colors={['#FF0000', '#00FF00']} 
        onColorsChange={mockOnColorsChange} 
      />
    );
    
    fireEvent.click(screen.getByText('Recommended'));
    
    // Wait for recommended colors to generate
    setTimeout(() => {
      const colorButtons = screen.getAllByRole('button');
      // Click the first recommended color
      fireEvent.click(colorButtons[0]);
      expect(mockOnColorsChange).toHaveBeenCalled();
    }, 100);
  });
});