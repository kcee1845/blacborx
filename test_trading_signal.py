import unittest
from unittest.mock import patch
from trading_signal import generate_signal, VIX_UPPER_THRESHOLD, VIX_LOWER_THRESHOLD

class TestTradingSignal(unittest.TestCase):

    def test_generate_signal_buy(self):
        vix_value = VIX_UPPER_THRESHOLD + 5  # e.g., 35.0
        with patch('builtins.print') as mock_print: # Suppress print
            signal = generate_signal(vix_value)
            self.assertEqual(signal, "BUY")

    def test_generate_signal_sell(self):
        vix_value = VIX_LOWER_THRESHOLD - 5  # e.g., 15.0
        with patch('builtins.print') as mock_print: # Suppress print
            signal = generate_signal(vix_value)
            self.assertEqual(signal, "SELL")

    def test_generate_signal_hold_above_lower(self):
        vix_value = VIX_LOWER_THRESHOLD + 5  # e.g., 25.0
        with patch('builtins.print') as mock_print: # Suppress print
            signal = generate_signal(vix_value)
            self.assertEqual(signal, "HOLD")

    def test_generate_signal_hold_at_lower_threshold(self):
        # Signal should be HOLD if VIX is exactly at the lower threshold
        vix_value = VIX_LOWER_THRESHOLD
        with patch('builtins.print') as mock_print: # Suppress print
            signal = generate_signal(vix_value)
            self.assertEqual(signal, "HOLD")

    def test_generate_signal_hold_at_upper_threshold(self):
        # Signal should be HOLD if VIX is exactly at the upper threshold
        vix_value = VIX_UPPER_THRESHOLD
        with patch('builtins.print') as mock_print: # Suppress print
            signal = generate_signal(vix_value)
            self.assertEqual(signal, "HOLD")

    def test_generate_signal_no_data(self):
        with patch('builtins.print') as mock_print: # Suppress print
            signal = generate_signal(None)
            self.assertEqual(signal, "NO_DATA")

    @patch('trading_signal.get_latest_vix_close')
    def test_integration_with_data_handler_buy(self, mock_get_latest_vix):
        mock_get_latest_vix.return_value = VIX_UPPER_THRESHOLD + 1
        # This tests the main block of trading_signal.py, not generate_signal directly with mocked VIX
        # For more direct testing of generate_signal with a live VIX value,
        # one would run trading_signal.py's main block.
        # Here, we are unit testing the generate_signal function itself.
        # The __main__ block in trading_signal.py is for demonstration.
        with patch('builtins.print') as mock_print: # Suppress print
            signal = generate_signal(mock_get_latest_vix())
            self.assertEqual(signal, "BUY")


if __name__ == '__main__':
    unittest.main()
