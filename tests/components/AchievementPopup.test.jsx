// tests/components/AchievementPopup.test.jsx
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import AchievementPopup from '../../src/components/AchievementPopup.jsx'

describe('AchievementPopup', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  it('should display achievement name when shown', () => {
    // Arrange
    const mockAchievement = {
      achievement: {
        name: 'First Login',
        description: 'Logged in for the first time!',
        rarity: 'COMMON',
        points: 1
      }
    }

    // Act
    render(
      <AchievementPopup 
        achievement={mockAchievement} 
        show={true} 
        onClose={vi.fn()} 
      />
    )

    // Assert
    expect(screen.getByText('First Login')).toBeInTheDocument()
  })

  it('should automatically call onClose after 5 seconds', () => {
    // Arrange
    const mockOnClose = vi.fn()
    const mockAchievement = {
      achievement: {
        name: 'Test Achievement',
        description: 'Test description',
        rarity: 'RARE',
        points: 10
      }
    }

    // Act
    render(
      <AchievementPopup 
        achievement={mockAchievement} 
        show={true} 
        onClose={mockOnClose} 
      />
    )

    // Assert 1
    expect(mockOnClose).not.toHaveBeenCalled()
    // Fast-forward 5 seconds
    vi.advanceTimersByTime(5000)
    // Assert 2
    expect(mockOnClose).toHaveBeenCalledTimes(1)
  })

it('should not render when show is false', () => {
  // Arrange
  const mockAchievement = {
    achievement: {
      name: 'Hidden Achievement',
      description: 'Should not see this',
      rarity: 'EPIC',
      points: 50
    }
  }

  // Act
  const { container } = render(
    <AchievementPopup 
      achievement={mockAchievement} 
      show={false} 
      onClose={vi.fn()} 
    />
  )

  // Assert
  expect(container.firstChild).toBeNull()
  expect(screen.queryByText('Hidden Achievement')).not.toBeInTheDocument()
})

it('should call onClose when Awesome button is clicked', () => {
  // Arrange
  const mockOnClose = vi.fn()
  const mockAchievement = {
    achievement: {
      name: 'Clickable Achievement',
      description: 'Test clicking',
      rarity: 'LEGENDARY',
      points: 100
    }
  }

  // Act
  render(
    <AchievementPopup 
      achievement={mockAchievement} 
      show={true} 
      onClose={mockOnClose} 
    />
  )

  const button = screen.getByRole('button', { name: /awesome/i })
  button.click()

  // Assert
  expect(mockOnClose).toHaveBeenCalledTimes(1)
  })
})
