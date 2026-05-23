<?php

namespace data;

enum ApplicationVersionType
{
    case PATCH;
    case MINOR;
    case MAJOR;
    case RELEASE;
    case BETA;
    case ALPHA;
}