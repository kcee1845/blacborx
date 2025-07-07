import pandas as pd
import requests
from io import StringIO

VIX_HISTORY_URL = "https://cdn.cboe.com/api/global/us_indices/daily_prices/VIX_History.csv"

def fetch_vix_data() -> pd.DataFrame:
    """
    Fetches the VIX historical data from the CBOE website.

    Returns:
        pd.DataFrame: A DataFrame containing the VIX data with columns
                      ['DATE', 'OPEN', 'HIGH', 'LOW', 'CLOSE'].
                      Returns an empty DataFrame if fetching fails.
    """
    try:
        response = requests.get(VIX_HISTORY_URL)
        response.raise_for_status() # Raise an exception for HTTP errors (4xx or 5xx)

        # The CSV data starts a few lines down, and has a header that pandas can infer.
        # We need to skip the initial lines that are not part of the CSV table.
        # Based on manual inspection of the file in a browser, the actual data starts after some header text.
        # Let's read the content and find where the actual header 'DATE,OPEN,HIGH,LOW,CLOSE' is.

        content = response.text
        # Find the line where the actual data headers start
        header_line_index = -1
        lines = content.splitlines()
        for i, line in enumerate(lines):
            if line.strip().upper().startswith("DATE,OPEN,HIGH,LOW,CLOSE"):
                header_line_index = i
                break

        if header_line_index == -1:
            print("Error: CSV header not found in the downloaded data.")
            return pd.DataFrame()

        # Use StringIO to treat the relevant part of the string as a file
        csv_data = StringIO("\n".join(lines[header_line_index:]))

        df = pd.read_csv(csv_data)
        df.columns = [col.strip().upper() for col in df.columns] # Standardize column names

        # Ensure DATE column is parsed as datetime
        df['DATE'] = pd.to_datetime(df['DATE'])

        return df

    except requests.exceptions.RequestException as e:
        print(f"Error fetching VIX data: {e}")
        return pd.DataFrame()
    except Exception as e:
        print(f"Error processing VIX data: {e}")
        return pd.DataFrame()

def get_latest_vix_close() -> float | None:
    """
    Fetches the latest VIX closing price.

    Returns:
        float | None: The latest VIX closing price, or None if an error occurs.
    """
    df = fetch_vix_data()
    if not df.empty:
        # Data is typically sorted with the latest date last, but let's sort just in case
        df_sorted = df.sort_values(by='DATE', ascending=False)
        latest_close = df_sorted['CLOSE'].iloc[0]
        return float(latest_close)
    return None

if __name__ == "__main__":
    # Test the functions
    print("Fetching VIX data...")
    vix_df = fetch_vix_data()

    if not vix_df.empty:
        print("Successfully fetched VIX data. Shape:", vix_df.shape)
        print("Last 5 entries:")
        print(vix_df.tail())

        latest_vix = get_latest_vix_close()
        if latest_vix is not None:
            print(f"\nLatest VIX Close: {latest_vix}")
        else:
            print("\nCould not retrieve the latest VIX close.")
    else:
        print("Failed to fetch VIX data.")

    # Example of how to get the VIX value from yesterday (if today's isn't posted yet)
    # This requires knowing the market schedule, which is outside the scope of this simple fetcher.
    # For now, 'latest' means the last entry in the CSV.
    # If the CSV updates mid-day for the current day, this will get it.
    # If it only updates end-of-day, then "latest" is yesterday's close until the update.
    # This is acceptable for a daily signal.

    # Test with a known problematic file structure (if any) - current approach is robust for header finding.
    # The cdn.cboe.com CSV has a few lines of metadata at the top before the actual CSV headers.
    # For example:
    # VIX - Cboe Volatility Index
    # Daily Market Statistics
    # Business Day: May 23 2024
    #
    # DATE,OPEN,HIGH,LOW,CLOSE
    # 01/02/1990,17.24,17.24,17.24,17.24
    # ...
    # My fetch_vix_data function attempts to handle this by finding the 'DATE,OPEN,HIGH,LOW,CLOSE' header.

    # Check if pandas is installed, if not, we'd need to add it to requirements.
    # For now, assuming pandas and requests are available.
    # In a real project, these would be in requirements.txt
    # run_in_bash_session: pip install pandas requests (if not already available in the environment)
