from vix_data_handler import get_latest_vix_close

# Define VIX thresholds for trading signals
# These are example values and should be adjusted based on strategy and backtesting.
VIX_UPPER_THRESHOLD = 30.0  # Example: High fear, potential buy signal (contrarian) or sell (panic)
VIX_LOWER_THRESHOLD = 20.0  # Example: Low fear, potential sell signal (complacency) or buy (stability)

# The interpretation of VIX signals can vary:
# 1. Contrarian:
#    - VIX spikes (high fear) -> Buy signal (market overreaction, expect bounce)
#    - VIX drops (low fear/complacency) -> Sell signal (market may be overbought, expect correction)
# 2. Momentum/Risk-off:
#    - VIX spikes -> Sell signal (exit risky assets)
#    - VIX drops -> Buy signal (enter/hold risky assets)

# For this example, let's assume a simple contrarian approach for equity markets:
# - High VIX suggests market panic, potentially a good time to buy oversold assets.
# - Low VIX suggests market complacency, potentially a good time to sell overbought assets.
# The user's request "send a live trading signal" is generic. This interpretation is a common one.

def generate_signal(current_vix: float | None) -> str:
    """
    Generates a trading signal based on the current VIX value.

    Args:
        current_vix (float | None): The current VIX value.

    Returns:
        str: The trading signal ("BUY", "SELL", "HOLD", or "NO_DATA").
    """
    if current_vix is None:
        return "NO_DATA"

    print(f"Current VIX: {current_vix}, Upper Threshold: {VIX_UPPER_THRESHOLD}, Lower Threshold: {VIX_LOWER_THRESHOLD}")

    if current_vix > VIX_UPPER_THRESHOLD:
        # VIX is high (fear > 30), suggesting potential market bottom (contrarian BUY)
        return "BUY"
    elif current_vix < VIX_LOWER_THRESHOLD:
        # VIX is low (complacency < 20), suggesting potential market top (contrarian SELL)
        return "SELL"
    else:
        # VIX is in a neutral range (20-30)
        return "HOLD"

if __name__ == "__main__":
    print("Generating trading signal based on the latest VIX data...")
    latest_vix_value = get_latest_vix_close()

    if latest_vix_value is not None:
        print(f"Fetched latest VIX value: {latest_vix_value}")
        signal = generate_signal(latest_vix_value)
        print(f"Generated Trading Signal: {signal}")
    else:
        print("Could not fetch the latest VIX value. Signal: NO_DATA")

    print("\nTesting with example VIX values:")
    test_vix_high = 35.0
    signal_high = generate_signal(test_vix_high)
    print(f"Test VIX: {test_vix_high}, Signal: {signal_high} (Expected: BUY)")

    test_vix_low = 15.0
    signal_low = generate_signal(test_vix_low)
    print(f"Test VIX: {test_vix_low}, Signal: {signal_low} (Expected: SELL)")

    test_vix_neutral = 25.0
    signal_neutral = generate_signal(test_vix_neutral)
    print(f"Test VIX: {test_vix_neutral}, Signal: {signal_neutral} (Expected: HOLD)")

    signal_none = generate_signal(None)
    print(f"Test VIX: None, Signal: {signal_none} (Expected: NO_DATA)")
