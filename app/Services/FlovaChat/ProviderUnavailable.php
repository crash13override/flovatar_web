<?php

namespace App\Services\FlovaChat;

/** The AI engine is down or refusing on purpose (gateway offline / paused / capped): FlovaChat "rests", nothing stored. */
class ProviderUnavailable extends ProviderException
{
}
