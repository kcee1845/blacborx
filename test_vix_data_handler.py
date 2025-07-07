import unittest
from unittest.mock import patch, MagicMock
import pandas as pd
from io import StringIO
import requests # <--- ADD THIS IMPORT
from vix_data_handler import fetch_vix_data, get_latest_vix_close

# Sample CSV data that mimics the structure of the CBOE VIX history file
# including initial descriptive lines before the actual CSV header.
SAMPLE_CSV_CONTENT_VALID = """Cboe Volatility Index (VIX)
Data Source: Cboe
URL: https://cdn.cboe.com/api/global/us_indices/daily_prices/VIX_History.csv

DATE,OPEN,HIGH,LOW,CLOSE
05/20/2024,12.5,12.8,12.0,12.2
05/21/2024,12.2,13.0,12.1,12.9
05/22/2024,13.0,13.5,12.9,13.3
"""

SAMPLE_CSV_CONTENT_EMPTY_DATA = """Cboe Volatility Index (VIX)
Data Source: Cboe
URL: https://cdn.cboe.com/api/global/us_indices/daily_prices/VIX_History.csv

DATE,OPEN,HIGH,LOW,CLOSE
"""

SAMPLE_CSV_CONTENT_NO_HEADER = """Cboe Volatility Index (VIX)
Data Source: Cboe
Some other text
05/20/2024,12.5,12.8,12.0,12.2
"""

class TestVixDataHandler(unittest.TestCase):

    @patch('vix_data_handler.requests.get')
    def test_fetch_vix_data_success(self, mock_get):
        # Mock the requests.get call
        mock_response = MagicMock()
        mock_response.status_code = 200
        mock_response.text = SAMPLE_CSV_CONTENT_VALID
        mock_response.raise_for_status = MagicMock()
        mock_get.return_value = mock_response

        df = fetch_vix_data()

        self.assertIsInstance(df, pd.DataFrame)
        self.assertFalse(df.empty)
        self.assertEqual(len(df), 3)
        self.assertListEqual(list(df.columns), ['DATE', 'OPEN', 'HIGH', 'LOW', 'CLOSE'])
        self.assertEqual(df['CLOSE'].iloc[-1], 13.3)
        self.assertTrue(pd.api.types.is_datetime64_any_dtype(df['DATE']))

    @patch('vix_data_handler.requests.get')
    def test_fetch_vix_data_http_error(self, mock_get):
        # Mock requests.get to raise an HTTP error
        mock_response = MagicMock()
        mock_response.raise_for_status.side_effect = requests.exceptions.HTTPError("404 Client Error")
        mock_get.return_value = mock_response

        # Suppress print output during this test
        with patch('builtins.print') as mock_print:
            df = fetch_vix_data()
            self.assertTrue(df.empty)
            mock_print.assert_called_with("Error fetching VIX data: 404 Client Error")


    @patch('vix_data_handler.requests.get')
    def test_fetch_vix_data_request_exception(self, mock_get):
        # Mock requests.get to raise a generic RequestException
        mock_get.side_effect = requests.exceptions.RequestException("Connection error")

        with patch('builtins.print') as mock_print:
            df = fetch_vix_data()
            self.assertTrue(df.empty)
            mock_print.assert_called_with("Error fetching VIX data: Connection error")

    @patch('vix_data_handler.requests.get')
    def test_fetch_vix_data_no_header_found(self, mock_get):
        mock_response = MagicMock()
        mock_response.status_code = 200
        mock_response.text = SAMPLE_CSV_CONTENT_NO_HEADER
        mock_response.raise_for_status = MagicMock()
        mock_get.return_value = mock_response

        with patch('builtins.print') as mock_print:
            df = fetch_vix_data()
            self.assertTrue(df.empty)
            mock_print.assert_called_with("Error: CSV header not found in the downloaded data.")

    @patch('vix_data_handler.requests.get')
    def test_fetch_vix_data_empty_actual_data(self, mock_get):
        # Test case where header is found but there are no data rows
        mock_response = MagicMock()
        mock_response.status_code = 200
        mock_response.text = SAMPLE_CSV_CONTENT_EMPTY_DATA
        mock_response.raise_for_status = MagicMock()
        mock_get.return_value = mock_response

        df = fetch_vix_data()
        self.assertTrue(df.empty) # pandas read_csv with only headers results in an empty DataFrame

    def test_get_latest_vix_close_success(self):
        # Prepare a sample DataFrame as fetch_vix_data would return
        data = {
            'DATE': pd.to_datetime(['2024-05-20', '2024-05-21', '2024-05-22']),
            'OPEN': [12.5, 12.2, 13.0],
            'HIGH': [12.8, 13.0, 13.5],
            'LOW': [12.0, 12.1, 12.9],
            'CLOSE': [12.2, 12.9, 13.3]
        }
        sample_df = pd.DataFrame(data)

        # Mock fetch_vix_data to return this sample DataFrame
        with patch('vix_data_handler.fetch_vix_data', return_value=sample_df):
            latest_close = get_latest_vix_close()
            self.assertEqual(latest_close, 13.3)

    def test_get_latest_vix_close_unsorted_data(self):
        # Data might not always be sorted by date in the CSV, though usually it is.
        # The function should sort it.
        data = {
            'DATE': pd.to_datetime(['2024-05-22', '2024-05-20', '2024-05-21']),
            'CLOSE': [13.3, 12.2, 12.9]
        }
        sample_df = pd.DataFrame(data)
        with patch('vix_data_handler.fetch_vix_data', return_value=sample_df):
            latest_close = get_latest_vix_close()
            self.assertEqual(latest_close, 13.3) # Corresponds to 2024-05-22

    def test_get_latest_vix_close_empty_df(self):
        # Mock fetch_vix_data to return an empty DataFrame
        with patch('vix_data_handler.fetch_vix_data', return_value=pd.DataFrame()):
            latest_close = get_latest_vix_close()
            self.assertIsNone(latest_close)

if __name__ == '__main__':
    # Need to import requests for the side_effect in test_fetch_vix_data_http_error
    import requests
    unittest.main()
