<?php

namespace App\Services\FlovaChat;

use RuntimeException;

/** A request FlovaChat refuses before spending anything: HTTP status + stable error code + friendly text. */
class Refusal extends RuntimeException
{
    public function __construct(public readonly string $errorCode, public readonly int $status, string $message, public readonly array $extra = [])
    {
        parent::__construct($message);
    }

    public function toResponse()
    {
        return response()->json(['error' => $this->errorCode, 'message' => $this->getMessage()] + $this->extra, $this->status);
    }
}
