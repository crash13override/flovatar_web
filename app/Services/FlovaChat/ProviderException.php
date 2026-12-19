<?php

namespace App\Services\FlovaChat;

use RuntimeException;

/** A provider call failed (HTTP error, timeout, empty reply). Nothing is stored or charged for it. */
class ProviderException extends RuntimeException
{
}
