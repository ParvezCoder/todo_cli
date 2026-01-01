from datetime import datetime


def format_date(date_string):
    """
    Format a date string for display
    :param date_string: ISO date string
    :return: Formatted date string
    """
    date = datetime.fromisoformat(date_string.replace('Z', '+00:00'))
    return date.strftime('%Y-%m-%d')


def is_valid_task_id(task_id):
    """
    Validate if a task ID is valid
    :param task_id: The task ID to validate
    :return: True if valid, false otherwise
    """
    return task_id is not None and task_id != ''


def pad_string(string, length, pad_char=' '):
    """
    Pad a string to a specific length
    :param string: The string to pad
    :param length: The target length
    :param pad_char: The character to pad with
    :return: The padded string
    """
    s = str(string)
    if len(s) >= length:
        return s
    else:
        return s + pad_char * (length - len(s))