import unittest
from monitor import check, URLS


def valid(url):
    return {"verdict": "PASS", "googleCanonical": url}


class MonitorTests(unittest.TestCase):
    def test_all(self):
        self.assertTrue(check(URLS, valid))

    def test_pending_does_not_skip_other_checks(self):
        seen = []
        def read(url):
            seen.append(url)
            return {"verdict": "NEUTRAL"} if len(seen) == 1 else valid(url)
        self.assertFalse(check(URLS, read))
        self.assertEqual(seen, URLS)

    def test_duplicate_or_missing(self):
        for urls in (URLS[:-1], URLS[:-1] + URLS[:1]):
            with self.assertRaises(ValueError):
                check(urls, valid)

    def test_different_canonical(self):
        self.assertFalse(check(URLS, lambda url: valid(URLS[0])))

    def test_missing_data(self):
        with self.assertRaises(ValueError):
            check(URLS, lambda url: {})


if __name__ == "__main__":
    unittest.main()
