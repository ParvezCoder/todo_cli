#!/usr/bin/env python3

import sys
import os

# Add the src directory to the path so we can import modules
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'src'))

from cli import main as cli_main


def main():
    cli_main()


if __name__ == '__main__':
    main()