import { renderHook } from '@testing-library/react-hooks';
import { Dimensions } from 'react-native';
import { useResponsive } from '../hooks/useResponsive';

// Mock react-native-orientation-locker
jest.mock('react-native-orientation-locker', () => ({
  addOrientationListener: jest.fn(),
  unlockAllOrientations: jest.fn(),
}));

// Mock Dimensions
const mockDimensions = {
  get: jest.fn(),
  addEventListener: jest.fn(),
  removeEventListener: jest.fn(),
};

jest.mock('react-native', () => ({
  ...jest.requireActual('react-native'),
  Dimensions: mockDimensions,
}));

describe('useResponsive', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return correct screen size for xs breakpoint', () => {
    mockDimensions.get.mockReturnValue({ width: 320, height: 568 });

    const { result } = renderHook(() => useResponsive());

    expect(result.current.screenSize).toBe('xs');
    expect(result.current.orientation.isPortrait).toBe(true);
  });

  it('should return correct screen size for md breakpoint', () => {
    mockDimensions.get.mockReturnValue({ width: 768, height: 1024 });

    const { result } = renderHook(() => useResponsive());

    expect(result.current.screenSize).toBe('md');
    expect(result.current.orientation.isPortrait).toBe(true);
  });

  it('should detect landscape orientation', () => {
    mockDimensions.get.mockReturnValue({ width: 1024, height: 768 });

    const { result } = renderHook(() => useResponsive());

    expect(result.current.orientation.isLandscape).toBe(true);
    expect(result.current.orientation.orientation).toBe('landscape');
  });

  it('should return correct dimensions', () => {
    const dimensions = { width: 375, height: 667 };
    mockDimensions.get.mockReturnValue(dimensions);

    const { result } = renderHook(() => useResponsive());

    expect(result.current.dimensions).toEqual(dimensions);
  });
});
