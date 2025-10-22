package org.radarbase.management.web

import org.springframework.stereotype.Controller
import org.springframework.web.bind.annotation.GetMapping

@Controller
class SpaForwardController {

    // Forward top-level routes
    @GetMapping("/auth", "/admin")
    fun forwardTop(): String = "forward:/index.html"

    // Forward nested routes under those prefixes
    @GetMapping("/auth/**", "/admin/**")
    fun forwardNested(): String = "forward:/index.html"
}
