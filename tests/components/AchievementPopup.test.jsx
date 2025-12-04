import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { AchievementPopup } from '../../src/components/AchievementPopup.jsx'

describe('AchievementPopup', () => {
  it('should display achievement name when shown', () => {
    const mockAchievement = {
      achievement: {
        name: 'First Login',
        description: 'Logged in for the first time!',
        rarity: 'COMMON',
        points: 1
      }
    }

    render(
      <AchievementPopup 
        achievement={mockAchievement} 
        show={true} 
        onClose={vi.fn()} 
      />
    )

    expect(screen.getByText('First Login')).toBeInTheDocument()
  })
})

