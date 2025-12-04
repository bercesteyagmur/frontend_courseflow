// tests/context/AchievementProvider.test.jsx
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, act } from '@testing-library/react'
import { useContext } from 'react'
import AchievementProvider from '../../src/context/AchievementProvider.jsx'
import { AchievementContext } from '../../src/context/AchievementContext.jsx'

import getUserAchievements from '../../src/api/achievementService.js'
import { getUserIdFromToken } from '../../src/api/Jwt.js'
import useAuth from '../../src/hooks/useAuth.js'

// Mock dependencies
vi.mock('../../src/api/achievementService.js', () => ({
  default: vi.fn(() => Promise.resolve([]))
}))

vi.mock('../../src/api/Jwt.js', () => ({
  getUserIdFromToken: vi.fn(() => null)
}))

vi.mock('../../src/hooks/useAuth.js', () => ({
  default: vi.fn(() => ({ 
    auth: null
  }))
}))

// Test component
const TestComponent = () => {
  const { showPopup } = useContext(AchievementContext)
  return <div data-testid="show-popup">{showPopup.toString()}</div>
}

describe('AchievementProvider', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('shows popup when user has recent achievement', async () => {
    // Arrange
    const mockToken = 'test-token'
    const mockUserId = 'user-123'
    const recentTime = new Date(Date.now() - 5000).toISOString()
    
    const mockAchievement = {
      id: 1,
      occurredAt: recentTime,
      achievement: { name: 'First Post', rarity: 'COMMON' }
    }

    // Setup mocks
    useAuth.mockReturnValue({ auth: { accessToken: mockToken } })
    getUserIdFromToken.mockReturnValue(mockUserId)
    getUserAchievements.mockResolvedValue([mockAchievement])

    // Act
    render(
      <AchievementProvider>
        <TestComponent />
      </AchievementProvider>
    )

    // Fast-forward the 1500ms delay
    await act(async () => {
      vi.advanceTimersByTime(1600)
      await Promise.resolve() // Flush promises
    })

    // Assert
    expect(screen.getByTestId('show-popup')).toHaveTextContent('true')
    expect(getUserIdFromToken).toHaveBeenCalledWith(mockToken)
    expect(getUserAchievements).toHaveBeenCalledWith(mockUserId)
  })

    it('does not show popup for old achievement', async () => {
    // Arrange
    const mockToken = 'test-token'
    const mockUserId = 'user-123'
    const oldTime = new Date(Date.now() - 20000).toISOString() // 20 seconds old
    
    const mockAchievement = {
      id: 1,
      occurredAt: oldTime,
      achievement: { name: 'Old Achievement', rarity: 'COMMON' }
    }

    // Setup mocks
    useAuth.mockReturnValue({ auth: { accessToken: mockToken } })
    getUserIdFromToken.mockReturnValue(mockUserId)
    getUserAchievements.mockResolvedValue([mockAchievement])

    // Act
    render(
      <AchievementProvider>
        <TestComponent />
      </AchievementProvider>
    )

    // Fast-forward the 1500ms delay
    await act(async () => {
      vi.advanceTimersByTime(1600)
      await Promise.resolve() // Flush promises
    })

    // Assert
    expect(screen.getByTestId('show-popup')).toHaveTextContent('false')
  })

  it('clears popup when auth token is removed', async () => {
    // Arrange
    const mockToken = 'test-token'
    const mockUserId = 'user-123'
    const recentTime = new Date(Date.now() - 5000).toISOString()
    
    const mockAchievement = {
      id: 1,
      occurredAt: recentTime,
      achievement: { name: 'First Post', rarity: 'COMMON' }
    }

    // Setup mocks
    useAuth.mockReturnValue({ auth: { accessToken: mockToken } })
    getUserIdFromToken.mockReturnValue(mockUserId)
    getUserAchievements.mockResolvedValue([mockAchievement])

    const { rerender } = render(
      <AchievementProvider>
        <TestComponent />
      </AchievementProvider>
    )

    // Wait for popup to show
    await act(async () => {
      vi.advanceTimersByTime(1600)
      await Promise.resolve()
    })

    expect(screen.getByTestId('show-popup')).toHaveTextContent('true')

    // Act
    useAuth.mockReturnValue({ auth: null })
    
    await act(async () => {
      rerender(
        <AchievementProvider>
          <TestComponent />
        </AchievementProvider>
      )
      await Promise.resolve()
    })

    // Assert
    expect(screen.getByTestId('show-popup')).toHaveTextContent('false')
  })
})
