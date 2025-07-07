from vix_data_handler import get_latest_vix_close
from trading_signal import generate_signal, VIX_UPPER_THRESHOLD, VIX_LOWER_THRESHOLD

def run_trading_signal_app():
    """
    Main function for the VIX Trading Signal Application.
    Fetches the latest VIX data, generates a trading signal,
    and prints the information.
    """
    print("VIX Trading Signal App")
    print("======================")

    print("Fetching the latest VIX data...")
    latest_vix = get_latest_vix_close()

    if latest_vix is None:
        print("Could not retrieve VIX data. Exiting.")
        return

    print(f"Latest VIX value: {latest_vix:.2f}")

    # Display the thresholds being used
    print(f"Signal Logic: BUY if VIX > {VIX_UPPER_THRESHOLD}, SELL if VIX < {VIX_LOWER_THRESHOLD}, else HOLD.")

    print("\nGenerating trading signal...")
    signal = generate_signal(latest_vix)

    print("\n--- CURRENT TRADING SIGNAL ---")
    print(f"VIX: {latest_vix:.2f}")
    print(f"Signal: {signal}")
    print("------------------------------")

if __name__ == "__main__":
    run_trading_signal_app()
