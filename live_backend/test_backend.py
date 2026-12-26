"""Run with python -m unittest test_backend from live_backend."""

import unittest
from core.analysis import WORKFLOWS
from core.store import work
from unittest.mock import patch, MagicMock
import io


class Backend(unittest.TestCase):
    @patch.dict(
        "os.environ",
        SUPABASE_URL="https://example.invalid",
        SUPABASE_PUBLISHABLE_KEY="test",
    )
    @patch("core.store.urlopen")
    def test_list(self, remote):
        resp = MagicMock()
        resp.__enter__.return_value = io.BytesIO(b"[]")
        remote.return_value = resp
        self.assertEqual(
            work({"app": "deskly", "action": "list"}, "f" * 64), {"items": []}
        )
        self.assertIn("app=eq.deskly", remote.call_args.args[0].full_url)

    def test_reject_empty_title(self):
        with self.assertRaises(ValueError):
            work({"app": "deskly", "action": "create", "title": " "}, "f" * 64)
