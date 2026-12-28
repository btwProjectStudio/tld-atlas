
'use strict';
// Dedicated drawing for the local sheet. No marker or navigation coordinates
// come from these illustrations. The world still uses the shared survey.
function lakeBanks(){
 // Survey in the sheet's own axes. These outlines are independent of the
 // simplified world overview. A single contour runs from the dam to the lake
 // and back, so the two banks meet without an outline across the mouth.
 const reservoir=
 'M3789 -8 L3785 27 L3777 61 Q3775 68 3775 75 L3778 109 Q3778 116 3776 123 L3765 151 Q3763 158 3761 164 L3758 178 Q3756 184 '+
 '3758 187 L3763 196 '+
 'Q3754 218 3760 230 L3742 263 L3744 280 Q3744 285 3742 292 L3738 312 Q3736 319 3738 326 L3743 342 Q3745 349 3743 356 L3736 '+
 '377 '+
 'Q3718 431 3723 447 L3711 481 L3712 498 Q3712 503 3710 510 L3704 530 Q3702 537 3703 542 L3705 553 Q3706 558 3704 565 L3697 '+
 '595 '+
 'L3706 607 L3748 622 Q3755 624 3757 619 L3760 607 Q3762 602 3766 598 L3776 590 Q3780 586 3783 583 L3790 576 Q3793 573 3799 '+
 '570 L3811 565 Q3817 562 3821 556 L3835 539 '+
 'L3841 507 L3853 493 Q3857 489 3858 482 L3865 454 Q3866 447 3870 441 L3878 427 Q3882 421 3884 414 L3888 394 Q3890 387 3894 '+
 '381 L3901 369 Q3905 363 3904 358 L3902 342 '+
 'Q3920 316 3920 279 L3938 244 L3935 230 Q3934 226 3936 219 L3941 198 Q3943 191 3946 185 L3954 162 Q3957 156 3956 152 L3953 '+
 '140 '+
 'L3964 119 L3969 69 Q3970 62 3972 57 L3978 46 Q3980 41 3980 34 L3981 -8 Z';
 // Downstream from the dam, at the rail deck, then past Alan’s Cave.
 const west=
 'M3706 617 L3697 639 L3699 653 Q3699 658 3695 664 L3688 675 Q3684 681 3680 687 L3670 702 Q3666 708 3664 713 L3659 729 Q3652 '+
 '744 3629 756 '+
 'L3616 773 3604 776 Q3560 798 3554 822 L3541 852 L3535 873 Q3533 879 3529 885 L3520 899 Q3516 905 3515 912 L3509 940 '+
 'L3490 960 L3476 990 Q3473 996 3468 1001 L3450 1018 Q3444 1035 3427 1041 L3399 1048 3371 1065 '+
 'L3338 1075 L3324 1083 Q3320 1086 3313 1087 L3288 1091 Q3245 1105 3228 1139 L3210 1170 3202 1215 '+
 'L3212 1267 L3206 1302 Q3205 1309 3208 1315 L3216 1332 Q3219 1338 3220 1345 L3225 1385 Q3226 1392 3229 1398 L3239 1420 Q3242 '+
 '1426 3244 1428 L3248 1432 Q3250 1434 3250 1438 L3252 1451 '+
 'Q3293 1488 3290 1504 L3296 1529 L3283 1553 Q3280 1559 3275 1564 L3253 1582 Q3248 1587 3242 1590 L3231 1596 Q3225 1599 3218 '+
 '1601 L3188 1613 '+
 'L3163 1631 L3130 1642 Q3123 1644 3117 1647 L3091 1658 Q3040 1681 3021 1726 L3012 1756 3019 1798 '+
 'Q3029 1834 3057 1847 L3083 1869 L3117 1882 Q3124 1885 3131 1886 L3158 1891 Q3165 1892 3171 1895 L3196 1905 Q3202 1908 3209 '+
 '1910 L3262 1923 '+
 'L3287 1934 L3304 1937 Q3310 1938 3316 1942 L3346 1960 Q3352 1964 3358 1966 L3376 1972 Q3400 1986 3404 2001 L3400 2022 '+
 'Q3386 2041 3354 2043 L3326 2056 3294 2066 Q3270 2079 3268 2105 L3263 2147 '+
 'Q3253 2188 3233 2197 L3215 2222 L3198 2231 Q3192 2234 3189 2240 L3182 2252 Q3179 2258 3179 2265 L3178 2298 Q3178 2305 3181 '+
 '2311 L3190 2331 '+
 'L3186 2353 L3196 2378 Q3199 2384 3197 2391 L3193 2405 Q3191 2412 3192 2418 L3194 2431 Q3195 2437 3195 2444 L3193 2490 Q3193 '+
 '2497 3191 2504 L3186 2527 '+
 'L3183 2551 Q3184 2573 3167 2594 L3156 2608 Q3152 2618 3143 2624 L3116 2633 Q3108 2645 3101 2654 ';
 const east=
 'L3240 2498 L3236 2479 Q3235 2473 3236 2466 L3239 2439 Q3240 2432 3239 2426 L3235 2412 Q3234 2406 3235 2399 L3239 2384 Q3240 '+
 '2377 3238 2370 L3233 2351 Q3231 2344 3231 2338 L3232 2317 '+
 'Q3213 2272 3235 2250 L3256 2235 L3265 2222 Q3268 2218 3272 2215 L3281 2208 Q3285 2205 3287 2198 L3296 2174 Q3298 2167 3299 '+
 '2160 L3301 2132 '+
 'Q3304 2102 3327 2097 L3350 2088 3381 2083 Q3439 2070 3441 2037 L3447 1997 '+
 'Q3440 1963 3404 1949 L3366 1927 L3348 1922 Q3342 1920 3336 1916 L3306 1899 Q3300 1895 3295 1893 L3283 1890 Q3278 1888 3271 '+
 '1886 L3245 1878 '+
 'L3220 1876 L3185 1862 Q3179 1859 3172 1858 L3151 1854 Q3144 1853 3138 1850 L3118 1841 Q3112 1838 3108 1834 L3096 1823 Q3066 '+
 '1808 3063 1783 '+
 'L3060 1754 L3073 1732 Q3077 1726 3083 1722 L3107 1702 Q3113 1698 3119 1695 L3137 1685 Q3143 1682 3150 1679 L3189 1664 Q3196 '+
 '1661 3202 1658 L3234 1646 Q3240 1643 3246 1640 L3277 1623 '+
 'L3322 1588 L3330 1567 Q3333 1560 3333 1553 L3336 1499 Q3332 1473 3317 1463 L3280 1405 3276 1381 '+
 'L3267 1369 L3260 1342 Q3258 1335 3258 1329 L3260 1315 Q3260 1309 3259 1302 L3251 1267 Q3250 1260 3251 1253 L3255 1226 Q3256 '+
 '1219 3256 1213 L3255 1198 Q3255 1192 3257 1185 L3266 1163 '+
 'Q3274 1148 3316 1135 L3357 1122 L3393 1105 Q3399 1102 3406 1100 L3424 1095 Q3431 1093 3435 1089 L3445 1082 Q3449 1078 3455 '+
 '1074 L3488 1054 '+
 'L3516 1016 L3519 998 Q3520 992 3524 986 L3535 968 Q3539 962 3540 956 L3544 942 Q3545 936 3548 930 L3569 891 Q3573 856 3590 '+
 '837 '+
 'L3623 814 3634 799 Q3690 769 3698 741 L3715 712 L3719 701 Q3720 698 3723 692 L3731 681 Q3734 675 3737 669 L3754 637 Z';
 // Pond and narrow creek. The blind's shore and northern fork remain dry.
 const pond=
 'M382.1 2011.3 L396.4 2010.1 Q402.9 2005.1 410.7 2005.1 L421.1 2003.8 Q432.7 1988.8 457.4 1983.8 L478.2 '+
 '1977.5 L487.3 1970 L504.2 1961.3 L535.4 1953.8 L545.8 1956.3 Q553.6 1958.8 560.1 1951.3 L569.2 1942.5 L582.2 '+
 '1941.3 L603 1943.8 L626.4 1946.3 Q639.4 1951.3 649.8 1956.3 L665.4 1967.5 L673.2 1978.8 L692.7 1985 L716 '+
 '1995 L736.8 2011.3 L752.4 2021.3 L766.7 2025.1 L774.5 2028.8 L796.6 2028.8 L813.5 2010.1 L818.7 2005.1 '+
 'L813.5 2015.1 L805.7 2027.6 L794 2032.6 L788.8 2042.6 L787.5 2053.8 Q784.9 2057.6 778.4 2057.6 L774.5 2058.8 '+
 'L770.6 2068.8 L762.8 2076.3 L756.3 2072.6 L744.6 2076.3 L726.4 2086.4 L716 2088.9 L686.2 2093.9 L670.6 '+
 '2098.9 L665.4 2106.4 L661.5 2125.1 L664.1 2135.1 L662.8 2142.6 L660.2 2147.6 L655 2161.4 L649.8 2173.9 '+
 'Q635.5 2190.2 613.4 2180.2 L601.7 2171.4 L596.5 2152.6 L606.9 2138.9 L606.9 2127.6 L599.1 2113.9 L591.3 '+
 '2108.9 L588.7 2082.6 L588.7 2065.1 L580.9 2051.3 L560.1 2036.3 L547.1 2018.8 Q543.2 2013.8 536.7 2017.6 '+
 'L510.7 2031.3 L495.1 2037.6 L488.6 2045.1 L483.4 2058.8 L479.5 2065.1 L476.9 2080.1 L457.4 2081.4 L444.4 '+
 '2075.1 L423.7 2053.8 L414.6 2045.1 L405.5 2038.8 L396.4 2033.8 Z M823.9 2001.3 L833 1995 L844.7 1992.5 '+
 'L860.3 1983.8 L872 1980 L861.6 1988.8 L851.2 1993.8 L834.3 1998.8 Z M895.4 1966.3 L911 1955 L918.8 1953.8 '+
 'L913.6 1958.8 L904.5 1961.3 Z M922.7 1950 Q926.6 1943.8 942.2 1938.8 L970.8 1931.3 L991.6 1925 L1011 1911.2 '+
 'L1024 1905 L1051.3 1892.5 L1065.6 1886.2 L1086.4 1881.2 L1100.7 1876.2 L1082.5 1885 L1064.3 1895 L1040.9 '+
 '1903.7 L1011 1921.2 L992.9 1928.8 L986.4 1936.3 L970.8 1940 L959.1 1943.8 L942.2 1943.8 Z M1174.8 1867.5 '+
 'L1194.3 1861.2 L1212.5 1853.7 L1229.4 1846.2 L1254.1 1837.4 L1271 1829.9 L1286.5 1826.2 L1313.8 1823.7 '+
 'L1329.4 1818.7 L1320.3 1826.2 L1313.8 1829.9 L1304.7 1828.7 L1296.9 1832.4 L1273.6 1833.7 L1263.2 1838.7 '+
 'L1241.1 1848.7 L1219 1858.7 L1195.6 1865 L1181.3 1868.7 Z M1355.4 1811.2 L1371 1801.2 L1376.2 1801.2 L1368.4 '+
 '1807.4 Z M1380.1 1799.9 L1395.7 1788.7 L1417.8 1779.9 L1433.4 1768.6 L1449 1762.4 L1467.2 1759.9 L1459.4 '+
 '1764.9 L1437.3 1769.9 L1423 1779.9 L1404.8 1787.4 L1387.9 1799.9 Z ';
 // Southwest coves, south beach, cabin headland and central peninsula.
 const coast=
 'L3058 2663 Q3051 2665 3044 2667 L3027 2673 Q3020 2675 3013 2673 L2997 2667 Q2990 2665 2983 2666 L2951 2674 Q2944 '+
 '2675 2937 2673 L2916 2669 Q2909 2667 2903 2664 L2886 2655 Q2880 2652 2873 2654 L2857 2659 Q2850 2661 2848 2654 L2845 2640 '+
 'Q2843 2633 2837 2636 L2834 2639 Q2828 2642 2822 2638 L2812 2631 Q2806 2627 2802 2625 L2799 2625 Q2795 2623 2788 2621 L2763 '+
 '2616 Q2756 2614 2754 2609 L2753 2607 Q2751 2602 2744 2601 L2736 2599 Q2729 2598 2726 2592 L2724 2587 Q2721 2581 2714 2579 '+
 'L2704 2574 Q2697 2572 2694 2567 L2691 2565 Q2688 2560 2681 2559 L2675 2559 Q2668 2558 2662 2561 L2650 2567 Q2644 2570 2641 '+
 '2568 L2638 2566 Q2635 2564 2630 2569 L2627 2574 Q2622 2579 2617 2578 L2614 2577 Q2609 2576 2602 2578 L2596 2581 Q2589 2583 '+
 '2585 2580 L2582 2579 Q2578 2576 2571 2577 L2540 2584 Q2533 2585 2528 2590 L2524 2595 Q2519 2600 2516 2597 L2514 2594 Q2511 '+
 '2591 2506 2595 L2500 2600 Q2495 2604 2493 2610 L2491 2613 Q2489 2619 2496 2620 L2504 2620 Q2511 2621 2509 2628 L2508 2635 '+
 'Q2506 2642 2513 2643 L2521 2643 Q2528 2644 2534 2647 L2551 2653 Q2557 2656 2564 2658 L2574 2663 Q2581 2665 2585 2671 L2588 '+
 '2676 Q2592 2682 2585 2684 L2577 2686 Q2570 2688 2570 2695 L2570 2702 Q2570 2709 2564 2713 L2554 2718 Q2548 2722 2547 2729 '+
 'L2544 2765 Q2543 2772 2548 2777 L2552 2782 Q2557 2787 2563 2785 L2566 2785 Q2572 2783 2576 2789 L2583 2802 Q2587 2808 2592 '+
 '2813 L2608 2826 Q2613 2831 2618 2836 L2635 2858 Q2640 2863 2646 2866 L2649 2868 Q2655 2871 2658 2877 L2661 2880 Q2664 2886 '+
 '2663 2893 L2663 2898 Q2662 2905 2667 2910 L2685 2925 Q2690 2930 2696 2934 L2708 2941 Q2714 2945 2721 2946 L2725 2946 Q2732 '+
 '2947 2734 2941 L2734 2938 Q2736 2932 2734 2928 L2734 2926 Q2732 2922 2735 2919 L2737 2916 Q2740 2913 2744 2916 L2747 2919 '+
 'Q2751 2922 2750 2929 L2750 2934 Q2749 2941 2745 2945 L2742 2947 Q2738 2951 2740 2957 L2740 2962 Q2742 2968 2749 2968 L2781 '+
 '2966 Q2788 2966 2795 2966 L2832 2966 Q2839 2966 2837 2960 L2836 2955 Q2834 2949 2840 2953 L2844 2956 Q2850 2960 2853 2966 '+
 'L2855 2970 Q2858 2976 2865 2978 L2884 2983 Q2891 2985 2890 2979 L2890 2976 Q2889 2970 2894 2969 L2897 2969 Q2902 2968 2908 '+
 '2972 L2914 2977 Q2920 2981 2923 2988 L2932 3012 Q2935 3019 2940 3024 L2943 3028 Q2948 3033 2953 3038 L2982 3072 Q2987 3077 '+
 '2994 3079 L3015 3084 Q3022 3086 3019 3092 L3017 3097 Q3014 3103 3018 3109 L3029 3124 Q3033 3130 3032 3137 L3030 3155 Q3029 '+
 '3162 3033 3168 L3040 3181 Q3044 3187 3043 3194 L3039 3220 Q3038 3227 3032 3230 L3015 3239 Q3009 3242 3008 3249 L3008 3256 '+
 'Q3007 3263 3010 3269 L3024 3295 Q3027 3301 3024 3307 L3014 3326 Q3011 3332 3009 3339 L3005 3361 Q3003 3368 3006 3374 L3019 '+
 '3398 Q3022 3404 3024 3411 L3031 3428 Q3033 3435 3037 3441 L3062 3471 Q3066 3477 3072 3480 L3089 3489 Q3095 3492 3101 3495 '+
 'L3121 3506 Q3127 3509 3133 3512 L3167 3525 Q3173 3528 3180 3528 L3199 3530 Q3206 3530 3212 3533 L3222 3538 Q3228 3541 3234 '+
 '3538 L3259 3529 Q3265 3526 3272 3528 L3289 3534 Q3296 3536 3301 3531 L3304 3529 Q3309 3524 3311 3517 L3324 3482 Q3326 3475 '+
 '3331 3470 L3359 3436 Q3364 3431 3369 3426 L3402 3398 Q3407 3393 3413 3389 L3428 3378 Q3434 3374 3439 3369 L3455 3356 Q3460 '+
 '3351 3466 3348 L3487 3337 Q3493 3334 3500 3332 L3514 3328 Q3521 3326 3525 3320 L3537 3298 Q3541 3292 3545 3292 L3548 3292 '+
 'Q3552 3292 3554 3299 L3558 3306 Q3560 3313 3566 3309 L3570 3307 Q3576 3303 3581 3308 L3601 3327 Q3606 3332 3612 3330 L3616 '+
 '3330 Q3622 3328 3627 3324 L3643 3311 Q3648 3307 3653 3302 L3658 3297 Q3663 3292 3670 3290 L3689 3284 Q3696 3282 3699 3276 '+
 'L3715 3243 Q3718 3237 3720 3230 L3725 3207 Q3727 3200 3721 3197 L3706 3192 Q3700 3189 3706 3185 L3712 3180 Q3718 3176 3715 '+
 '3170 L3712 3166 Q3709 3160 3703 3159 L3700 3158 Q3694 3157 3687 3155 L3679 3151 Q3672 3149 3670 3142 L3667 3133 Q3665 3126 '+
 '3667 3119 L3674 3093 Q3676 3086 3675 3079 L3675 3072 Q3674 3065 3677 3059 L3689 3029 Q3692 3023 3694 3016 L3701 2996 Q3703 '+
 '2989 3708 2984 L3722 2967 Q3727 2962 3728 2955 L3734 2922 Q3735 2915 3736 2908 L3739 2887 Q3740 2880 3742 2873 L3751 2853 '+
 'Q3753 2846 3758 2841 L3772 2828 Q3777 2823 3781 2818 L3788 2809 Q3792 2804 3795 2798 L3796 2793 Q3799 2787 3805 2783 L3810 '+
 '2778 Q3816 2774 3814 2767 L3810 2746 Q3808 2739 3807 2732 L3804 2689 Q3803 2682 3797 2679 L3789 2674 Q3783 2671 3780 2664 '+
 'L3758 2607 Q3755 2600 3750 2595 L3734 2575 Q3729 2570 3727 2563 L3724 2546 Q3722 2539 3716 2535 L3698 2522 Q3692 2518 3693 '+
 '2513 L3693 2510 Q3694 2505 3689 2503 L3686 2503 Q3681 2501 3674 2501 L3655 2499 Q3648 2499 3645 2493 L3642 2488 Q3639 2482 '+
 '3632 2481 L3622 2479 Q3615 2478 3609 2475 L3593 2468 Q3587 2465 3580 2466 L3561 2470 Q3554 2471 3547 2470 L3530 2468 Q3523 '+
 '2467 3517 2470 L3499 2481 Q3493 2484 3487 2487 L3475 2494 Q3469 2497 3464 2501 L3454 2509 Q3449 2513 3447 2520 L3440 2546 '+
 'Q3438 2553 3434 2559 L3405 2594 Q3401 2600 3399 2607 L3390 2628 Q3388 2635 3382 2638 L3378 2641 Q3372 2644 3372 2651 L3372 '+
 '2671 Q3372 2678 3374 2684 L3375 2688 Q3377 2694 3374 2700 L3364 2722 Q3361 2728 3363 2735 L3370 2751 Q3372 2758 3371 2765 '+
 'L3367 2786 Q3366 2793 3364 2800 L3352 2835 Q3350 2842 3347 2849 L3340 2868 Q3337 2875 3332 2880 L3327 2885 Q3322 2890 3315 '+
 '2890 L3296 2888 Q3289 2888 3283 2885 L3249 2870 Q3243 2867 3239 2862 L3214 2832 Q3210 2827 3208 2820 L3202 2807 Q3200 2800 '+
 '3202 2793 L3213 2765 Q3215 2758 3216 2751 L3218 2739 Q3219 2732 3223 2726 L3237 2700 Q3241 2694 3242 2687 L3242 2676 Q3243 '+
 '2669 3241 2662 L3232 2634 Q3230 2627 3232 2620 L3241 2592 Q3243 2585 3242 2578 L3237 2534 ';
 const islands=
 'M3033 2753 Q3029 2713 3055 2705 L3077 2701 Q3099 2711 3099 2741 L3081 2747 3066 2745 3049 2755 Z '+
 'M3252 2987 Q3270 2960 3291 2957 L3318 2972 L3329 3016 L3315 3069 L3300 3099 3278 3090 3263 3071 3254 3044 3259 3014 Z '+
 'M3044 3225 Q3051 3189 3077 3206 L3084 3219 3066 3219 3053 3229 Z ';
 return new Path2D([reservoir,pond,west+coast+east,islands].join(' '));
}

// Runtime. The following painting routines are shared with the crop worker.
// Stamp a small atlas of pen-and-ink spruce silhouettes, rather than doing
// thousands of individual fills and path allocations on the main thread.
const spruceCache={};
function lakeSpruces(){
 if(spruceCache.atlas&&spruceCache.day===day)return spruceCache.atlas;
 const sheet=surface(6*144,2*160),g=sheet.getContext('2d');
 const r=rng(3919);
 for(let i=0;i<12;i++){
  const ox=i%6*144+46,oy=Math.floor(i/6)*160+132;
  g.setTransform(1,0,0,1,ox,oy);
  const height=124;
  const wide=[.83,.72,.91,.64,.78,.85][i%6];
  g.scale(wide,1);
  function paint(d,tone){g.fillStyle=tone;g.fill(new Path2D(d))}
  paint('M-29 -8 L24 -11 43 -5 33 -4 68 2 55 4 95 14 67 11 76 17 42 13 48 18 2 9Z',day?'#233d4852':'#051e28a8');
  const dark=day?'#325951':'#0a242d',base=day?'#578477':i<6?'#19443f':'#14393a';
  const lit=day?'#a1c0a3':i<6?'#517f68':'#3e6e60',snow=day?'#f5fcec':'#92b9a2';
  paint('M-5 0 L-1 -114 5 -1 0 3Z',dark);
  for(let j=0;j<4;j++){
   const y=-15-j*24;
   const top=j===3?-height:y-57;
   const w=(46-j*8)*(.92+.16*r()),bend=2*r()-1;
   g.save();g.translate(bend*3,0);
   paint('M0 '+top+' L'+(-.66*w)+' '+(y-19)+' L'+(-.44*w)+' '+(y-22)+' L'+(-w)+' '+y+' L-8 '+(y-6)+' L0 '+(y-2)+' L'+w+' '+(y+1)+' L'+(.55*w)+' '+(y-20)+' L'+(.68*w)+' '+(y-17)+'Z',dark);
   paint('M0 '+top+' L'+(-w*.86)+' '+(y-4)+' L-5 '+(y-15)+' L'+(w*.68)+' '+(y-9)+'Z',base);
   paint('M0 '+top+' L'+(-w*.8)+' '+(y-8)+' L'+(-w*.4)+' '+(y-18)+' L-5 '+(y-14)+'Z',lit);
   if(j===3||r()<.21)paint('M0 '+top+' L'+(-w*.77)+' '+(y-11)+' L-3 '+(y-22)+' L'+(.53*w)+' '+(y-17)+'Z',snow);
   g.restore();
  }
 }
 spruceCache.day=day;spruceCache.atlas=sheet;
 return sheet;
}
function lakeForest(x,y){
 const clearing=treeClearance(3);
 const sheet=lakeSpruces(),s=spruceCache.positions||(spruceCache.positions=atob(lakeGrove));
 const [vw,vh]=viewSize(),dx=vw/(2*z)+50,dy=vh/(2*z)+55,mx=cx-x,my=cy-y;
 ctx.save();ctx.globalAlpha=day?.82:.94;
 // Position in sheet coordinates, upright in the final viewport.
 const tilt=spruceCache.tilt||0,co=Math.cos(tilt),si=Math.sin(tilt);
 ctx.rotate(-tilt);
 for(let i=0;i<s.length;i+=5){
  const packed=s.charCodeAt(i+1),ry=((packed&15)<<8)|s.charCodeAt(i+2);
  if(ry<my-dy)continue;
  if(ry>my+dy)break;
  const rx=(s.charCodeAt(i)<<4)+(packed>>4);
  if(Math.abs(rx-mx)>dx)continue;
  const scale=s.charCodeAt(i+3)/124,t=s.charCodeAt(i+4)%12;
  if(clearing.occupied(rx,ry,scale*124,co,si))continue;
  const u=co*rx-si*ry,v=si*rx+co*ry;
  ctx.drawImage(sheet,t%6*144,Math.floor(t/6)*160,144,160,u-46*scale,v-132*scale,144*scale,160*scale);
 }
 ctx.restore();
}
function lakeRocks(k=3){
 if(spruceCache.rocks?.k!==k){
  const lit=new Path2D(),shade=new Path2D(),crest=new Path2D(),cracks=new Path2D(),random=rng(59279);
  // Fine, broken hachures follow only existing cliffs. A continuous heavy
  // edge would look like another route, especially when zoomed out.
  for(const d of landforms[k][5].split('M').slice(1)){
   const a=d.split('Z')[0].trim().split(' ').map(Number),m=a.length;
   let area=0;
   for(let j=0;j<m;j+=2)area+=a[j]*a[(j+3)%m]-a[j+1]*a[(j+2)%m];
   for(let j=0;j<m;j+=2){
    const x=a[j],y=a[j+1],dx=a[(j+2)%m]-x,dy=a[(j+3)%m]-y;
    const length=Math.hypot(dx,dy);if(length<8)continue;
    const nx=-dy*Math.sign(area)/length,ny=dx*Math.sign(area)/length;
    const sunny=nx*.66+ny*.75>.12,n=Math.ceil(length/10);
    for(let i=0;i<n;i++){
     if(random()<.18)continue;
     const t=(i+random()*.34)/n,depth=7+random()*25;
     const u=x+t*dx,v=y+t*dy,kx=u+nx*depth,ky=v+ny*depth;
     const stroke=sunny?lit:shade;
     stroke.moveTo(kx,ky);stroke.lineTo(u+dx*.7/n,v+dy*.7/n);
     stroke.lineTo(u+dx*.22/n,v+dy*.22/n);stroke.closePath();
     if(sunny&&random()>.52){crest.moveTo(kx,ky);crest.lineTo(kx+dx*.88/n,ky+dy*.88/n)}
     cracks.moveTo(u,v);cracks.lineTo(kx+dx*.17/n,ky+dy*.17/n);
    }
   }
  }
  spruceCache.rocks={k,lit,shade,crest,cracks};
 }
 const {lit,shade,crest,cracks}=spruceCache.rocks;
 ctx.save();ctx.clip(ridgesByRegion[k][3],'evenodd');
 ctx.fillStyle=day?'#fffef47a':'#d6eee938';ctx.fill(lit);
 ctx.fillStyle=day?'#3e595f68':'#061c297d';ctx.fill(shade);
 line(cracks,day?'#1e404746':'#071e3075',1.45);
 line(crest,day?'#fffffdb0':'#d3edea55',1.9);
 ctx.restore();
}
// Surface identity is assigned by the surveyed polygons, never inferred
// from depth or distance to shore. All textures use the local paper grid.
function sheetIce(k,water,seam,open){
 const [,,a,b]=A.boxes[k],key='winter'+k;
 let paths=spruceCache[key];
 if(!paths){
  const wind=new Path2D(),slivers=new Path2D(),blue=new Path2D(),tide=new Path2D(),cracks=new Path2D(),r=rng(621+k);
  for(let i=0;i<a*b/4600;i++){
   const x=r()*a,y=r()*b,u=14+r()*38;
   wind.moveTo(x,y);wind.lineTo(x+u,y-u*.21);
   if(i%3===0){
    blue.moveTo(x-3,y+6);blue.lineTo(x+u*.57,y+6-u*.12);
    wind.moveTo(x+u*.61,y+3-u*.1);wind.lineTo(x+u*1.6,y+3-u*.31);
   }
   if(i%5===0){
    slivers.moveTo(x,y);slivers.lineTo(x+u*.7,y-7);slivers.lineTo(x+u,y-4);
    slivers.lineTo(x+u*.26,y+3);slivers.closePath();
   }
   if(k!==3&&i%2===0){
    tide.moveTo(x,y);tide.quadraticCurveTo(x+8,y-7,x+16,y);
    tide.quadraticCurveTo(x+24,y+6,x+32,y);tide.quadraticCurveTo(x+40,y-7,x+48,y);
    if(i%4===0){
     tide.moveTo(x+6,y+10);tide.quadraticCurveTo(x+14,y+3,x+22,y+10);
     tide.quadraticCurveTo(x+30,y+16,x+38,y+10);
    }
   }
  }
  if(seam)for(let y=-30;y<b+60;y+=42)for(let x=-70;x<a+70;x+=53){
   const u=x+r()*26,v=y+r()*22;
   cracks.moveTo(u-26,v-22);cracks.lineTo(u+5,v-11);cracks.lineTo(u-4,v+4);
   cracks.lineTo(u+21,v+20);cracks.moveTo(u-4,v+4);cracks.lineTo(u-21,v+8);
  }
  paths=spruceCache[key]={wind,blue,slivers,tide,cracks};
 }
 ctx.save();ctx.clip(water,'evenodd');
 const ice=ctx.createLinearGradient(0,0,a*.6,b);
 (day?['#c4e7e9','#a4d8df','#81b6cc']:['#68a9bd','#5293ac','#3c7c97']).forEach((col,i)=>ice.addColorStop(i/2,col));
 ctx.fillStyle=ice;ctx.fillRect(-20,-20,a+40,b+40);
 for(const [w,c] of [[95,'#b7eeed15'],[50,'#abf7fb24'],[24,'#c7ffff34'],[9,'#e1ffff59']])line(water,c,w);
 fill(paths.slivers,day?'#ffffff52':'#dfffff32');
 line(paths.blue,'#20435738',1.8);
 line(paths.wind,day?'#ffffffab':'#dffdff79',1.95);
 if(seam){
  ctx.save();ctx.clip(seam,'evenodd');
  ctx.fillStyle=day?'#66979c':'#2c6270';ctx.fillRect(0,0,a,b);
  line(paths.cracks,day?'#8f5a38':'#122e3a',5.7);
  line(paths.cracks,day?'#ffe6a5':'#ffd489',2.45);
  ctx.restore();
  line(seam,day?'#644528':'#123340',k===24?2.45:6);
  line(seam,day?'#ffcd72':'#f9c374',k===24?1.31:3.3);
 }
 if(open){
  ctx.save();ctx.clip(open,'evenodd');
  const sea=ctx.createLinearGradient(0,b*.25,0,b);
  sea.addColorStop(0,day?'#477996':'#174862');
  sea.addColorStop(1,day?'#214d70':'#0a2b47');
  ctx.fillStyle=sea;ctx.fillRect(0,0,a,b);
  line(paths.tide,day?'#d1efff70':'#98d7e35e',2.5);
  line(open,'#65999c4a',25);ctx.restore();
  line(open,day?'#d7f0e9':'#9dd6e0',k===24?1.24:3);
 }
 ctx.restore();
}
function lakeWater(water){
 ctx.save();
 line(water,day?'#425b5847':'#081e2f90',16);
 line(water,day?'#33585d':'#0b2e3b',7);
 sheetIce(3,water,null,null);
 line(water,day?'#427387':'#acdde4',clamp(.91/z,1.8,3.6));
 ctx.restore();
}
function lakeDam(){
 // Abutments, concrete ribs and maintenance walk form a single span.
 // The upstream crest meets the land on the west and the station on the east.
 ctx.save();ctx.translate(3635,594);ctx.rotate(.159);
 const rim='#102b34',snow=day?'#fff5da':'#deece0',ice=day?'#9abec3':'#83abb3';
 function face(d,color,w=1.6){fill(d,color);if(w)line(d,rim,w)}
 const shade=ctx.createLinearGradient(0,0,0,48);
 shade.addColorStop(0,'#2c4149');shade.addColorStop(.24,'#748b8b');shade.addColorStop(1,'#36545e');
 fill('M-3 0L175 -2 182 38 134 50 86 48 53 44 14 29Z','#071d2899');
 face('M0 0H178L181 34 134 39 61 39 0 29Z',shade,2.4);
 for(let i=9;i<=158;i+=17){
  const h=i<60?28+i/6:38;
  face('M'+i+' 2l-3 '+(h-2)+'h6l4 -3 -2 -'+(h-5)+'Z','#819795',1.18);
  line('M'+i+' 4l-3 '+(h-4),ice,1.7);
  line('M'+(i+5)+' 7v'+(h-12),'#203d49',2);
 }
 face('M-1 -8H178L172 6H-5Z','#b4c3b9',2.4);
 line('M1 -6H172',snow,3.6);line('M-2 3H173','#678083',1.4);
 for(let i=12;i<=163;i+=9)line('M'+i+' -9v8',rim,1.25);
 line('M9 -9H169',rim,1.6);line('M9 -10H169',snow,1);
 face('M-6 10V-9L5 -16 17 -13 14 22 1 32 -9 24Z','#536c72',1.9);
 face('M-6 -9L5 -16 17 -13 8 -4 -6 -3Z',snow);
 face('M-18 17L-8 9 2 14 6 29 -6 33 -20 29Z','#3c5a60');
 fill('M-18 17L-8 9 2 14 1 18 -9 15Z',ice);
 line('M68 41L91 42 100 40 122 42',ice,2);
 ctx.restore();
 // Fence the yard but leave the path from the railway unobstructed.
 ctx.save();
 const fence=(u,v,x,y)=>{
  const n=Math.ceil(Math.hypot(x-u,y-v)/13);
  for(let i=0;i<=n;i++){
   const a=u+(x-u)*i/n,b=v+(y-v)*i/n;
   line('M'+a+' '+b+'v-10',rim,2.2);line('M'+a+' '+(b-10)+'h1',snow,1.7);
  }
  for(const z of [-3,-9])line('M'+u+' '+(v+z)+'L'+x+' '+(y+z),'#243d44',1.4);
 };
 fence(3789,737,3909,758);fence(3909,758,3954,691);fence(3954,691,3953,633);
 ctx.restore();
}
// Fixed scenery. Angles, lengths and locations belong to the paper. Seeded
// texture varies only the bark, twigs and facets within each measured shape.
// A lip, flanking shelves and a fan of striated ice at the head of the
// surveyed creek. The centre is the edge, with positive y downstream.
function cascade(x,y,angle,unit,k){
 // Ink follows the local channel axis. No implied current direction or
 // extension of the water mask. Each stepped apron fades into the paper.
 const fit=plateReview[k]?.falls.find(f=>Math.abs(f[0]-x)<.8&&Math.abs(f[1]-y)<.8);
 const [,,rot=angle,width=1,span=1,dry=false]=fit||[];
 ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(unit*width,unit*span);
 ctx.lineCap=ctx.lineJoin='round';ctx.setLineDash([]);
 const ice=day?'#ecffff':'#caeeed',shade=day?'#26526a':'#0a3849';
 function gradient(a,b,c,d,stops){
  const g=ctx.createLinearGradient(a,b,c,d);
  stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));return g;
 }
 function wash(u,v,a,b,ink){
  ctx.save();ctx.translate(u,v);ctx.scale(a,b);
  const g=ctx.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,ink);g.addColorStop(1,ink.slice(0,7)+'00');ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();
 }
 const rand=rng((x*163+y*337)|0);
 // Where the stream is underground, keep ice on the face only.
 if(dry){
  wash(0,-5,42,38,day?'#707f80ad':'#19373eac');
  const ledge='M-42 -15 L-25 -9 -15 -13 -6 -11 2 -16 18 -13 26 -18 44 -15';
  fill(ledge+'L16 23 -18 16Z',gradient(0,-16,0,22,['#0f2d3dad','#2f505bab','#3190aa00']));
  line(ledge,gradient(-37,0,37,0,['#37575800',day?'#74847a':'#93adad','#17334400']),1.7);
 }

 for(const dir of [-1,1]){
  ctx.save();ctx.scale(dir,1);
  wash(21,-2,32,28,day?'#2a464984':'#0b2433b5');
  for(let i=4;i>=0;i--){
   const u=11+i*5+rand()*2,v=(rand()-.6)*12-1.6*i;
   ctx.save();ctx.translate(u,v);ctx.globalAlpha=(1-i*.196)*.89;
   fill('M-3 -8 L4 -12 12 -9 6 -4 5 6 -1 13 -4 6 Z',gradient(1,-10,5,12,[day?'#acb8ae':'#729090','#314f57','#1d404a00']));
   line('M-2 -7L2 -10L8 -9M1 -3L0 3',dir===1?'#b8d7ce85':'#e0f6efab',1.45);
   line('M4 -7L2 -3L1 5','#071e2a99',1.45);ctx.restore();
  }
  ctx.restore();
 }
 wash(0,-12,16,19,day?'#72c6e2b3':'#418db0b8');
 wash(1,13,25,19,day?'#72c5e1ca':'#3e95a9c8');
 const spill='M-10 -25Q-12 -17 -11 -11C-9 -4 -16 3 -14 11Q-16 17 -17 22L17 23 Q13 14 14 9 Q10 -6 11 -10 L9 -25Z';
 const grad=gradient(0,-25,0,24,['#71c6d900','#8fc7d6a1','#39778dcc','#5c9db1cd','#84cade97','#81d0dd00']);
 fill(spill,grad);
 const strands=gradient(0,-20,0,21,['#e7fffe00',ice,day?'#bce3edb1':'#9dd6e286',ice,'#b5f7ff00']);
 for(let i=-5;i<=5;i++){
  const u=i*1.94+(rand()-.5),v=-18+rand()*7,t=9+rand()*13,side=u*(1.15+rand()*.28);
  const ribbon='M'+u+' '+v+'Q'+(u+.8)+' -3 '+side+' '+t+' l'+(1+rand()*1.7)+' -3 Q'+(u+.7)+' -1 '+(u+1.6)+' '+(v+2)+'Z';
  fill(ribbon,i===1||i===-3?grad:strands);
 }
 line('M-10 -8 L-7 -10 -3 -9 0 -11 3 -9 5 -10 8 -8 12 -11',ice,1.15);
 wash(0,12,22,10,'#bce3e7ae');
 for(let i=0;i<41;i++){
  const u=(rand()+rand()-1)*21,v=8+rand()*10;
  line('M'+u+' '+v+' q1.5 -1 3.2 -.1',i%3?'#d8fbf2ad':'#99deeeaf',.65+rand()*1.18);
 }
 ctx.restore();
}
function windthrow(x,y,angle,length=72){
 const r=rng((x*1493+y*29)|0),wood=day?'#865532':'#88573d',
       low=day?'#46362a':'#0a1c24',hi=day?'#fff5dc':'#c3d6c9';
 ctx.save();ctx.translate(x,y);ctx.rotate(angle);
 ctx.lineCap=ctx.lineJoin='round';
 const h=length/2,t=Math.min(1.13,Math.max(.67,length/73));
 const trunk=new Path2D();trunk.moveTo(-h,0);trunk.lineTo(-h*.25,1.3*t);trunk.lineTo(h*.37,-.75*t);trunk.lineTo(h,0);
 ctx.save();ctx.translate(1,3.8*t);line(trunk,'#01131e60',10*t);ctx.restore();
 const branches=new Path2D(),glints=new Path2D();
 for(let i=0;i<8;i++){
  const u=h*(-.61+i*.199+.12*r()),sgn=i%2?-1:1;
  const v=sgn*(5+r()*13)*t,j=u+(2+11*r())*t;
  branches.moveTo(u,0);branches.lineTo(j,v*.88);branches.lineTo(j+3,v);
  if(r()>.42){branches.moveTo((u+j)/2,v*.42);branches.lineTo(j+6*t,v*.58)}
  if(sgn<0){glints.moveTo(u-1,-1);glints.lineTo(j-1,v*.84-1)}
 }
 line(branches,low,3.65*t);line(branches,wood,1.9*t);line(glints,hi,1.1*t);
 line(trunk,low,7.8*t);line(trunk,wood,5.1*t);
 ctx.save();ctx.translate(0,-1.7*t);line(trunk,hi,1.7*t,[14*t,4*t,21*t,1]);ctx.restore();
 circle(-h,0,3.9*t,'#c38b52',low,1.45*t);
 circle(-h-.25,0,1.3*t,'#734729');
 ctx.restore();
}
function rockSlide(x,y,angle,len,depth){
 const r=rng((x*97+y*111)|0),outline=day?'#3a4b4d':'#10252e';
 ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.lineJoin='round';
 const face='M-10 3L-9 -4L-1 -9L7 -7L12 3L5 9L-5 8Z';
 const n=Math.max(6,Math.ceil(len*depth/132));
 for(let j=0;j<n;j++){
  const u=(r()-.5)*len,v=(r()+r()-1)*depth*.56;
  const a=(.33+r()*.84)*(1-.55*Math.abs(u)/len);
  ctx.save();ctx.translate(u,v);ctx.rotate(r()*2-.85);ctx.scale(a,a);
  fill('M-12 5L-2 -3L15 0L19 6L5 13L-8 9Z','#031c288a');
  fill(face,day?'#77756b':'#536a71');line(face,outline,1.8);
  fill('M-8 -3L0 -7L7 -6L1 -1L-3 0Z',day?'#fffcec':'#d7e9e3');
  fill('M1 -1L7 -6L11 3L5 8L1 4Z',day?'#525759':'#28404a');
  ctx.restore();
 }
 ctx.restore();
}
function lakeEngravings(){
 // Printed details, in ground coordinates. These have no hit boxes, no
 // inventory and no count associated with the number of pen marks.
 ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 const dark=day?'#4b4539':'#12262a',grain=day?'#98704e':'#ac825b',
       light=day?'#f4dda9':'#e5bf86',snow=day?'#fffde8':'#d6e4d9';
 // Frozen Creek. Visual estimate from the creek head, not a measured elevation.
 cascade(1464,1759,1.15,1.14,3);
 // Timber piers point into the lake. Planking and end posts are part of
 // the shore, not interactive markers. The head of each T lies on the ice.
 for(const [x,y,u,v] of [[3761,2889,3722,2878],[3567,3357,3589,3305],[3300,3547,3283,3501]]){
  ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(v-y,u-x));
  const len=Math.hypot(u-x,v-y);
  function pier(x,w,len){
   ctx.fillStyle='#061d277c';ctx.fillRect(x+4,-w/2+3,len,w+1);
   ctx.fillStyle=dark;ctx.fillRect(x-1,-w/2-1,len+2,w+2);
   ctx.fillStyle=grain;ctx.fillRect(x,-w/2,len,w);
   for(let i=1;i<len-1;i+=4){ctx.fillStyle=light;ctx.fillRect(x+i,-w/2+.5,1.3,w-1)}
   ctx.fillStyle=snow;ctx.fillRect(x,-w/2,len,1.6);
   for(const a of [x+3,x+len-3])for(const b of [-w/2,w/2])circle(a,b,2.4,snow,dark,1.3);
  }
  pier(0,10,len);ctx.translate(len,0);ctx.rotate(Math.PI/2);pier(-17,11,34);ctx.restore();
 }
 // Through girders and abutments share the bearings of the Carter bridge.
 ctx.save();ctx.translate(3541.5,884.5);ctx.rotate(Math.atan2(15,195));
 for(const side of [-1,1]){
  ctx.save();ctx.scale(1,side);
  ctx.fillStyle='#061d2788';ctx.fillRect(-98,21,202,15);
  ctx.fillStyle=dark;ctx.fillRect(-100,17,200,15);
  ctx.fillStyle=day?'#665949':'#714839';ctx.fillRect(-98,19,196,10);
  const cross=new Path2D();
  for(let i=-96;i<96;i+=24){
   cross.moveTo(i,19);cross.lineTo(i+12,29);cross.lineTo(i+24,19);
  }
  line(cross,dark,5);line(cross,'#e3ac72',2.4);
  line('M-97 19H97 M-97 30H97','#cf9369',2.45);
  line('M-98 17H98',snow,1.9);
  for(const x of [-96,-48,0,48,96]){
   ctx.fillStyle=dark;ctx.fillRect(x-3,16,6,17);
   ctx.fillStyle=light;ctx.fillRect(x-1.6,17,3.2,14);
   circle(x,18.5,1.3,snow);
  }
  ctx.restore();
 }
 ctx.restore();
 // Loading platform parallel to the adjacent straight, offset from the bed.
 ctx.save();ctx.translate(2888,1008);ctx.rotate(-.646);
 ctx.fillStyle='#061d27a0';ctx.fillRect(-53,-8,114,27);
 ctx.fillStyle=dark;ctx.fillRect(-55,-13,110,25);
 ctx.fillStyle=grain;ctx.fillRect(-53,-11,106,21);
 for(let i=-51;i<=51;i+=5)line('M'+i+' -9v17',light,1.65);
 line('M-51 -10H51 M-51 8H51',dark,2);
 for(let i=-49;i<=49;i+=24){ctx.fillStyle=dark;ctx.fillRect(i,7,5,7)}
 line('M-53 -12H53',snow,2.4);ctx.restore();
 // Within the bounds of each stack only the wood grain is procedural.
 const piles=[
  [959.7,757.4,1.431,46.7],[1067.6,763,-0.337,45.4],[797.3,788.6,1.31,45.3],
  [861.6,819.3,1.29,46.9],[1011.7,826.2,1.237,43.7],[815.5,842.4,1.366,44.7],
  [992.9,859.9,1.266,43.3],[1117.6,863.7,1.932,44.1],[780.4,906.8,-1.193,45.8],
  [894.1,908.7,1.515,46.4],[1139.7,899.3,-0.399,45.1],[1002.6,926.2,1.6,43.8],
  [1045.5,925,1.423,44.3],[731.6,935,0.747,46],[716.7,954.4,0.712,49.8],
  [1116.3,978.8,0.027,46.8],[784.3,1071.3,1.66,44],[816.8,1071.9,1.263,47.2],
  [857.1,1069.4,1.171,43.4],[1668.6,527.2,0.028,44.2],[1681,689.2,1.895,44.9],
  [1623.1,727.3,0.028,44.2],[1845.4,712.3,0.027,46.8],[1875.9,733,0.055,45.6],
  [962.3,1147.6,-0.766,41.5],[1006.5,1127.6,-0.362,45.9],[2006,722,-0.303,42],
  [2038,739,-0.175,42],[2059,717,-0.23,42],[2061,834,-0.583,46],
  [2082,854,-0.652,40],[2210,930,-1.335,42],[2234,930,-1.489,40],
  [2343,718,-0.471,42],[2666,668,0.673,41],[2755,694,1.515,39],
  [2817,980,-0.636,41],[2805,1013,-0.676,42],[2822,1079,-0.605,43],
  [2863,1045,-0.66,43],[2909,1083,-0.605,43],[2958,1042,-0.656,41],
  [3036,906,-0.664,44],[3078,876,-0.63,45]
 ];
 for(const [x,y,a,len] of piles){
  ctx.save();ctx.translate(x,y);ctx.rotate(a);
  for(let i=0;i<3;i++){
   const l=len/2-i%2*2,v=(i-1)*6;
   ctx.fillStyle=dark;ctx.fillRect(-l-1,v-3.6,l*2+4,7.2);
   ctx.fillStyle=grain;ctx.fillRect(-l,v-2.45,l*2,4.9);
   ctx.fillStyle=light;ctx.fillRect(-l,v-2.45,l*1.78,1.3);
   circle(l,v,3,light,dark,1.2);
  }
  ctx.restore();
 }
 for(const item of [
  [319.7,1253.3,-0.211,47.8],[400.3,1274.6,-0.31,40.9],[181.3,1356.5,-0.916,36.3],
  [291.7,1332.7,-0.486,45.6],[317.7,1427.2,0.742,37],[491.2,1397.8,-0.338,71.6],
  [652.4,1629.8,-1.416,101.3],[820,1190.8,-0.268,56.6],[805.1,1467.8,-0.276,23],
  [286.5,1156.4,-0.478,19],[808.3,1220.8,2.485,16.4],[719.3,262,-1.996,53.6],
  [758.9,283.9,-1.412,65.9],[825.2,263.3,-1.919,83.8],[916.2,293.3,1.898,64.7],
  [260.6,621.7,0.544,53.2],[195.6,709.2,0.186,54.2],[373,751.7,-3.035,47.1],
  [478.9,785.5,2.116,87.8],[530.2,766.7,0.159,15.8],[556.2,772.4,0.159,23.7],
  [964.9,723.6,0.038,32.5],[783,763.6,-3.054,14.3],[779.7,835.5,-1.657,30.1],
  [950,856.2,-1.481,28.9],[752.4,921.8,-1.873,26.2],[834.3,928.1,0.19,26.5],
  [938.3,1073.2,2.012,30.4],[797.3,1078.2,1.611,32.5],[1488.6,491.6,1.534,35],
  [1484.7,531.6,-1.784,30.7],[1559.5,483.4,-2.355,44.2],[1829.1,734.9,0.248,25.5],
  [1827.2,742.4,0.358,25],[1367.1,707.3,-0.096,13.1],[1964.3,691.7,-1.803,28.3],
  [1925.3,791.8,2.357,49.6],[1594.5,1342.7,2.444,91.5],[1502.3,1513.5,0.31,24.6],
  [1859,1564.1,-1.423,44.3],[1942.8,1577.9,0.998,43.2],[1985.1,1567.3,-1.421,78.4],
  [1619.9,1975,-0.425,24.3],[1645.2,1961.9,-0.554,21.4],[1475.6,2274.6,2.35,72.1],
  [655,2628,-0.113,44.5],[721.2,2616.7,0.546,57.8],[950.6,2492.9,1.663,70.3],
  [1094.2,2865,-1.571,26.3],[1248.9,2933.2,2.571,37.1],[1428.8,2863.7,-1.253,54],
  [1510.7,2837.5,-2.579,44.6],[1532.2,2804.9,0.554,21.4],[1792.1,2816.8,1.949,91.5],
  [1204,3010.7,2.887,49.7],[1540,3033.8,2.926,87.8],[918.1,3025.1,1.532,33.8],
  [815.5,3096.4,0.951,78.3],[1437.3,3356.6,-0.735,87.6],[428.8,2830,2.365,83.8],
  [501.6,3118.9,1.833,40.1],[551,3197.7,2.771,86.4],[147.5,3312.8,2.742,80.4],
  [183.2,3357.2,-1.571,42.5],[269.7,3305.9,1.623,25],[612.7,3301.5,-1.377,47.2],
  [617.3,3556.1,1.491,97.9],[738.1,3507.9,-0.901,33.5],[458.7,3588.6,-0.625,64.1],
  [185.8,3534.2,2.359,55],[163.7,3576.1,0.819,34.2],[228.1,3579.8,0.637,21],
  [953.2,3606.1,0.781,60.4],[956.5,3641.1,-0.57,37.1],[1308.6,3559.8,0.503,41.5],
  [1881.1,3644.9,2.571,60.2],[495.1,2462.8,0.542,48.5],[868.7,1425.9,0.162,61.9],
  [870.7,1440.9,-0.469,55.4],[948.7,1210.8,0.503,41.5],[950,1198.3,0.965,54.8],
  [651.8,1990.7,-0.969,80.4],[738.1,1971.3,-1.755,99.3],[459.4,2096.4,-0.336,45.4],
  [657.6,2169.5,-1.518,98.9],[872.7,1965.0,-2.247,76.9],[1392.5,1796.2,-1.615,87.6],
  [434.7,2134.5,-2.117,42.4],[616.6,2221.4,2.05,42.3],[833,2127,0.4,58],
  [2104,856,-0.945,30],[2751,720,-0.42,34],[2846,970,-0.882,33],
  [2846,983,-1.035,17],[2854,1033,-0.847,28],[2886,1085,-0.792,30],
  [3036,885,-0.662,29],[3063,869,-1.21,25],[2968,1200,2.0,29],
  [2779,1353,1.092,38],[2060,1582,-2.442,46],[2380,1720,1.384,47],
  [2206,1865,0.125,76],[3482,1776,0.353,55],[3467,1785,1.045,41],
  [2020,2310,3.102,26],[2527,2514,-1.904,33],[2599,2530,-2.233,16],
  [2557,2578,-0.197,59],[2381,2650,1.736,27],[2048,3006,0.766,33],
  [2392,3048,-0.716,61],[2301,3509,1.353,81],[2336,3460,1.681,80],
  [2969,3268,0.375,26],[3005,3361,1.475,57],[3065,3592,0.69,50],
  [3108,3597,-0.431,53]
 ])windthrow(...item);
 // The two visible boardwalk segments by the forestry lookout.
 for(const [x,y,a,len] of [
  [1873.3,1431.6,-0.051,24.7],[1903.8,1462.2,1.462,47.8]
 ]){
  ctx.save();ctx.translate(x,y);ctx.rotate(a);
  const axis='M-'+len/2+' 0H'+len/2;
  line(axis,dark,15);line(axis,grain,12);line(axis,light,11,[1.5,3.8]);
  ctx.restore();
 }
 // The surveyed wires connect the portal, the camp, the trailers and the dam.
 rockSlide(1882,3648,-1.34,48,20);
 for(const wire of [
  [[1837,3723],[1866,3724],[1881,3690],[1870,3620],[1908,3566],[1932,3424],[1965,3289],[1993,3150],[2021,3013],[2053,2873],[2080,2741],[2111,2601],[2141,2456],[2172,2315],[2198,2183],[2233,2045],[2261,1907],[2291,1781],[2317,1633],[2355,1513],[2369,1447],[2474,1361],[2571,1279],[2677,1197],[2774,1120],[2852,1101],[2938,1029],[3034,951],[3122,888],[3179,851],[3294,861],[3395,862],[3623,891],[3698,947],[3714,901],[3716,858],[3747,767],[3798,677]],
  [[2141,2456],[2259,2493],[2360,2577]],
  [[3714,901],[3765,904],[3787,927]]
 ]){
  const trace='M'+wire.map(p=>p.join(' ')).join('L');
  line(trace,'#08243194',2.4);
  line(trace,day?'#cfcdad96':'#aec8c186',1);
  for(const [x,y] of wire.slice(1,-1)){
   if(x===3623)continue;
   line('M'+x+' '+y+'l-9 5','#07151c80',4);
   circle(x,y,3.8,light,dark,1.6);
  }
 }
 line('M1850 3810L1871 3805',dark,5);line('M1850 3809L1871 3804',light,2);
 // Wreck beside the rail bend, clear of the track. Only the existing
 // interactive landmark opens information about the derailment.
 // The little yellow crew motorcar has a raised central roof. Its wheels
 // sit on the curve, with the body visibly separate from the loading deck.
 const coach=lakeSpeeder();
 ctx.save();ctx.translate(2800,1116.5);ctx.rotate(-.646);
 ctx.fillStyle='#061d2275';ctx.fillRect(-21,-6,53,22);
 ctx.drawImage(coach,-26,-23,52,36);ctx.restore();
 for(const [x,y,a] of [[2324,1688,-.81],[2270,1734,.42],[2255,1778,-1.36],[1887,3601,-1.36],[1855,3678,-1.21]]){
  ctx.save();ctx.translate(x,y);ctx.rotate(a);
  ctx.fillStyle='#061d2275';ctx.fillRect(-23,-7,63,29);
  ctx.fillStyle=dark;ctx.fillRect(-34,-13,68,26);
  ctx.fillStyle=day?'#845a39':'#99624b';ctx.fillRect(-30,-10,60,21);
  for(let u=-27;u<31;u+=10){
   ctx.fillStyle='#563f31';ctx.fillRect(u,-10,2,21);
   ctx.fillStyle='#e2ab76';ctx.fillRect(u+2,-9,1.6,16);
  }
  ctx.fillStyle=snow;ctx.fillRect(-30,-10,60,3);
  ctx.restore();
 }
 ctx.restore();
}
function paintLakeSheet(){
 const [x,y,a,b]=A.boxes[3],land=new Path2D();
 land.rect(0,0,a,b);
 const water=overviewWater(3);
 ctx.save();ctx.translate(x,y);ctx.clip(land);
  lakeForest(x,y);lakeWater(water);trailLayer(3);lakeDam();
 paintInfrastructure(3,false);
 // The surveyed log and stone layer replaces decorative scatter.
 lakeEngravings();
 // The cut is engraved on the relief after the rail bed.
 ctx.restore();
}

// Shading is baked separately from the interactive vector sheet. The latter
// remains transparent, including the sharper crop requested after zooming.
const lakeLocal=()=>mode==='detail'&&region===3;
let lakePaper=null;
function lakeUnderlay(warm=false){
 const [x,y,a,b]=A.boxes[3];
 if(!lakePaper||lakePaper.day!==day){
  const img=new Image();
  lakePaper={day,img};
  img.onload=()=>{
   if(img!==lakePaper?.img||!lakeLocal())return;
   if(miniLayer?.region===3)miniLayer=null;
   readyMotion=null;
   if(!moving)frame();
  };
  img.src=day?'assets/v3/0a7f326ee2c7727e84ee.webp':'assets/v3/a6da62da90b96e40e358.webp';
 }
 const img=lakePaper.img;
 if(warm)return img;
 if(img.complete&&img.naturalWidth)ctx.drawImage(img,x,y,a,b);
 else{
  // Tonal separation remains available while the paper is loading.
  ctx.fillStyle=day?'#cfdecd':'#325650';ctx.fillRect(x,y,a,b);
  ctx.save();ctx.translate(x,y);fill(ridgesByRegion[3][3],day?'#aabbb3':'#536871');ctx.restore();
 }
}
function lakeNeatline(k=3){
 const [x,y,a,b]=A.boxes[k],W=a*z,H=b*z;
 ctx.save();ctx.translate(x,y);ctx.scale(1/z,1/z);
 const light=day?'#405e61':'#a7c7bb',accent=day?'#775a30':'#e5c597',trim=day?'#ebf2e4':'#122c33';
 const major=z>=.74?100:z<.105?1000:500,minor=major/5;
 ctx.lineWidth=.85;ctx.strokeStyle=day?'#28454e26':'#d7f6f31f';
 ctx.beginPath();
 for(let i=major;i<a;i+=major){ctx.moveTo(i*z,0);ctx.lineTo(i*z,H)}
 for(let i=major;i<b;i+=major){ctx.moveTo(0,i*z);ctx.lineTo(W,i*z)}
 ctx.stroke();
 ctx.strokeStyle=trim;ctx.lineWidth=7;ctx.strokeRect(-3,-3,W+6,H+6);
 ctx.lineWidth=1;ctx.strokeStyle=light;ctx.strokeRect(-1,-1,W+2,H+2);
 ctx.strokeStyle=day?'#547476':'#63827a';ctx.strokeRect(-6,-6,W+12,H+12);
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 10px ui-monospace,monospace';
 ctx.lineCap='butt';
 for(let i=0;i<4;i++){
  const side=i%2?H:W,sideLen=i%2?b:a;
  const dir=i<2?1:-1;
  ctx.save();ctx.translate(i===1||i===2?W:0,i>=2?H:0);
  ctx.rotate(i*Math.PI/2);
  ctx.fillStyle=accent;
  ctx.fillRect(-6,-6,19,2);ctx.fillRect(-6,-6,2,19);
  for(let f=minor;f<sideLen;f+=minor){
   const u=dir===1?f*z:side-f*z;
   const labelled=f%major===0;
   if(u<13||u>side-13)continue;
   ctx.fillStyle=labelled?accent:light;
   ctx.fillRect(u-.55,-6,1.1,labelled?-5:-2);
   if(!labelled||Math.min(u,side-u)<18)continue;
   ctx.save();ctx.translate(u,-18);ctx.rotate(-i*Math.PI/2-sheetAxis(k).rad);
   ctx.lineWidth=3;ctx.strokeStyle=trim;ctx.strokeText(String(f),0,0);
   ctx.fillStyle=light;ctx.fillText(String(f),0,0);ctx.restore();
  }
  ctx.restore();
 }
 ctx.restore();
}

// Linework registered to this sheet. Thin lines describe relative slopes
// without numeric intervals. Never used to infer climbability or ice safety.
function reliefInk(k){
 const spec=plateReview[k];if(!spec)return;
 const [,,W,H]=A.boxes[k],f=clamp(Math.max(W,H)/3180,.54,1.32);
 const marks=spruceCache['relief'+k]??=spec.paths.map(d=>new Path2D(d));
 const [edge,bench,high]=marks;
 ctx.save();
 const water=overviewWater(k);
 if(water){
  const dry=new Path2D(water);dry.rect(-2,-2,W+4,H+4);ctx.clip(dry,'evenodd');
 }
 ctx.lineJoin=ctx.lineCap='round';
 slopeColour(k,marks);
 if(![23,24,25].includes(k)){
  const [shelf,rise,,steep]=ridgesByRegion[k];
  for(const [p,fillColor,ink] of [[shelf,day?'#cbb58735':'#91bda41f','#07272b78'],[rise,day?'#aa84572b':'#9bbbbb34','#0927319a'],[steep,day?'#6c827b15':'#7a989f2e','#0f263393']]){
   if(!p)continue;
   fill(p,fillColor);
   ctx.save();ctx.clip(p,'evenodd');
   for(const [d,shade] of [[39,'0a'],[21,'12'],[9,'15']])line(p,(day?'#67451f':'#061c28')+shade,d*f);
   ctx.restore();
   line(p,day?'#604e3a8b':ink,f*1.95);
   ctx.save();ctx.translate(-1.3*f,-1.55*f);line(p,day?'#ffffea72':'#bde3ce56',1.45*f);ctx.restore();
  }
 }
 if(k===3){
  fill(high,day?'#cda5733b':'#91b0ad36');
  fill(bench,day?'#a5805424':'#bedbcd1d');
 }
 // The feathered tint is attached to the same outline at every scale.
 for(const [path,major] of [[edge,true],[bench,false],[high,true]]){
  ctx.save();
  for(const [d,opacity] of [[59,.039],[34,.054],[18,.05],[7,.048]]){
   ctx.globalAlpha=opacity*(major?1:.64);
   ctx.translate(0,f*1.35);
   line(path,day?'#774722':'#051721',d*f);
  }
  ctx.restore();
  ctx.save();ctx.translate(-1.2*f,-2.4*f);
  line(path,day?'#fffeeb80':major?'#c7e6d670':'#d6ece449',f*(major?1.95:1.55));ctx.restore();
  line(path,day?major?'#6854369e':'#634d375c':major?'#0c2529ba':'#0a1f2c8a',f*(major?2.36:1.63));
 }
 ctx.restore();
}

// Diffuse cartographic colour near manually mapped changes of slope.
// The raster contains pigment and light, never heights or navigable cells.
function slopeColour(k,strokes){
 const [,,width,height]=A.boxes[k];
 let last=spruceCache.tint;
 if(last?.k===k&&last.day===day){ctx.drawImage(last.sheet,0,0,width,height);return}
 const scale=Math.min(.33,620/Math.max(width,height)),a=Math.ceil(width*scale),b=Math.ceil(height*scale);
 const sheet=surface(a,b),g=sheet.getContext('2d',{willReadFrequently:true});
 const f=clamp(Math.max(width,height)/3180,.54,1.35);
 g.setTransform(a/width,0,0,b/height,0,0);
 g.lineCap='round';g.lineJoin='round';
 const [ledge,rise,,scarp]=ridgesByRegion[k];
 function band(p,t){if(!p)return;g.fillStyle='rgba(0,0,0,'+t+')';g.fill(p,'evenodd')}
 function rim(p,t,w){
  if(!p)return;
  g.strokeStyle='rgba(0,0,0,'+t+')';g.lineWidth=f*w;g.stroke(p);
 }
 if(![23,24,25].includes(k)){
  band(ledge,.25);band(rise,.36);band(scarp,.42);
  rim(scarp,.51,16);
 }
 if(k===3){
  band(strokes[2],.54);band(strokes[1],.36);
  // Close the north-facing perimeter beyond the neatline.
  band(new Path2D(plateReview[k].north),.38);
 }
 const native=civilPlates[k]?.survey?.rims;
 if(native&&k!==9){const outline=new Path2D(native);rim(outline,.5,39);rim(outline,.5,12)}
 for(const p of strokes){rim(p,.58,36);rim(p,.69,12)}
 const pixels=g.getImageData(0,0,a,b),d=pixels.data,N=a*b;
 const src=new Float32Array(N),aux=new Float32Array(N),far=new Float32Array(N);
 for(let i=0;i<N;i++)src[i]=d[4*i+3]/255;
 function blur(arr,r){
  const n=2*r+1;
  for(let y=0;y<b;y++){
   const j=y*a;
   let sum=arr[j]*(r+1);
   for(let x=1;x<=r;x++)sum+=arr[j+Math.min(x,a-1)];
   for(let x=0;x<a;x++){
    aux[j+x]=sum/n;
    sum+=arr[j+Math.min(x+r+1,a-1)]-arr[j+Math.max(0,x-r)];
   }
  }
  for(let x=0;x<a;x++){
   let sum=aux[x]*(r+1);
   for(let y=1;y<=r;y++)sum+=aux[x+Math.min(y,b-1)*a];
   for(let y=0;y<b;y++){
    arr[y*a+x]=sum/n;
    sum+=aux[x+Math.min(y+r+1,b-1)*a]-aux[x+Math.max(0,y-r)*a];
   }
  }
 }
 const r=Math.max(2,Math.round(20*f*scale));
 blur(src,r);blur(src,r);far.set(src);blur(far,r*3);blur(far,r*3);
 const tilt=spruceCache.tilt||0,cs=Math.cos(tilt),sn=Math.sin(tilt);
 const ux=.58*cs+.82*sn,uy=.82*cs-.58*sn;
 for(let i=0;i<N;i++){
  const j=4*i,m=src[i],t=far[i],x=i%a;
  const dx= x>=2&&x<a-2 ? src[i+2]-src[i-2]+far[i+2]-far[i-2] : 0;
  const dy= i>=2*a&&i<N-2*a ? src[i+2*a]-src[i-2*a]+far[i+2*a]-far[i-2*a] : 0;
  const slope=Math.tanh((dx*ux+dy*uy)*1.85);
  const c=Math.min(1,.79*t+.53*m);
  const shade=92*slope;
  d[j]=(day?184:97)+shade+(day?16:31)*c;
  d[j+1]=(day?192:138)+shade+(day?-12:16)*c;
  d[j+2]=(day?169:145)+shade+(day?-15:14)*c;
  d[j+3]=Math.min(126,(day?82:83)*c+97*Math.abs(slope));
 }
 g.putImageData(pixels,0,0);
 if(last)last.sheet.width=last.sheet.height=1;
 spruceCache.tint={k,day,sheet};
 ctx.drawImage(sheet,0,0,width,height);
}
// The Airfield has three different settings: an isolated rock face with
// twin hanging icefalls, shelves crossing the ice and the spur at Stone Pass.
// All paths use the regional sheet. No connecting stream or new route is
// assumed between the separate bodies of ice.
// Shared silhouette for the fine engraving and the pointer readout.
function airfieldFallShape(){
  const lip='M-14 -13 Q-10 -17 -7 -14 L-2 -15 2 -12 7 -14 10 -11 14 -12';
  const face=lip+' L12 -5 Q12 6 17 10 L14 11 19 16 11 16 7 20 1 17 -4 20 -10 17 -15 18 -13 14 -19 13 Q-13 9 -13 1 Z';
  return {lip,face};
}
function airfieldEscarpments(falls,k=16){
 const dark=day?'#3e5554':'#0d2830',lite=day?'#fff5ce':'#a0bcb2',
       slate=day?'#829288':'#426268',cap=day?'#fafae5':'#dae8dc',
       ice=day?'#d7f0f3':'#83c8d8',shadow=day?'#31494c':'#071e28';
 const random=rng(169163);
 const gradient=(x,y,a,b,...colors)=>{
  const g=ctx.createLinearGradient(x,y,a,b);
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;
 };
 const wet=overviewWater(k);
 ctx.save();ctx.lineJoin='round';ctx.lineCap='round';ctx.setLineDash([]);
 // Crest and toe in plan, drawn by eye from the contour bands. Each strip tapers
 // into an existing contour. Fissures vary along it, never between frames.
 function strata(p,opacity=1){
  const n=p.length-1,lip=new Path2D(),base=new Path2D();
  for(let i=0;i<=n;i++){
   const [x,y,a,b]=p[i];
   if(!i){lip.moveTo(x,y);base.moveTo(a,b)}
   else {lip.lineTo(x,y);base.lineTo(a,b)}
  }
  const [x,y]=p[0],[a,b]=p[n];
  ctx.save();
  for(const [w,amp] of [[47,.105],[23,.147],[11,.19],[5,.21]]){
   ctx.globalAlpha=opacity*amp;
   line(base,gradient(x,y,a,b,shadow+'00',shadow,shadow,shadow+'00'),w);
  }
  for(let j=1;j<=n;j++){
   const [x,y,u,v]=p[j-1],[a,b,c,d]=p[j];
   const alpha=Math.min(1,Math.min(j,n+1-j)/3);
   ctx.globalAlpha=opacity*alpha;
   const band=gradient((x+a)/2,(y+b)/2,(u+c)/2,(v+d)/2,lite,slate,dark,shadow+'38');
   const face=new Path2D();face.moveTo(x,y);face.lineTo(a,b);face.lineTo(c,d);face.lineTo(u,v);face.closePath();
   fill(face,band);line(face,band,.72);
   const count=Math.ceil(Math.hypot(a-x,b-y)/4.2);
   for(let q=0;q<count;q++){
    let t=(q+random()*.56)/count;
    let r=Math.min(1,t+(.4+random()*.7)/count);
    const sx=x+(a-x)*t,sy=y+(b-y)*t,ex=x+(a-x)*r,ey=y+(b-y)*r;
    const dx=u+(c-u)*t-sx,dy=v+(d-v)*t-sy;
    const depth=.42+random()*.51,fx=sx+dx*depth,fy=sy+dy*depth;
    const mx=sx+dx*.32+random()*3-1.6,my=sy+dy*.32+random()*2-1;
    const facet=new Path2D();facet.moveTo(sx,sy);facet.lineTo(ex,ey);facet.lineTo(fx,fy);facet.lineTo(mx,my);facet.closePath();
    fill(facet,random()<.58?shadow+'68':lite+'45');
    const seam=new Path2D();seam.moveTo(sx,sy);seam.lineTo(mx,my);seam.lineTo(fx,fy);
    line(seam,gradient(sx,sy,fx,fy,dark+'ba',shadow+'a5',dark+'00'),.7+random()*.7);
    if(random()>.6){
     const top=new Path2D();top.moveTo(sx,sy);top.lineTo(ex,ey);top.lineTo(mx,my);
     fill(top,cap+'a1');
    }
   }
  }
  ctx.globalAlpha=opacity*.92;
  line(lip,gradient(x,y,a,b,dark+'00',dark,dark,dark+'00'),2.6);
  line(lip,gradient(x,y,a,b,cap+'00',cap,cap,cap+'00'),1.38);
  ctx.restore();
 }
 // Keep the banks distinct from the stream. The long wall is continuous
 // even across the gap between the two hanging falls.
 ctx.save();const land=new Path2D(wet);land.rect(-5,-5,Math.max(4490,A.boxes[k][2]+10),4410);ctx.clip(land,'evenodd');
 if(k===16){
 strata([[4100,393,4100,393],[4114,426,4104,426],[4125,433,4107,439],[4128,455,4110,453],[4136,466,4117,475],[4159,468,4148,488],[4177,477,4164,497],[4194,479,4174,501],[4206,494,4184,502],[4215,496,4190,517],[4229,513,4197,537],[4233,529,4204,543],[4244,539,4207,553],[4243,555,4218,564],[4253,561,4221,573],[4261,578,4230,593],[4259,587,4239,607],[4271,612,4249,612],[4271,624,4253,626],[4275,635,4262,642],[4286,663,4273,659],[4301,687,4294,685],[4322,704,4322,704]]);
 strata([[4180,505,4180,505],[4160,505,4159,512],[4144,501,4146,510],[4122,507,4126,521],[4103,524,4106,535],[4071,533,4074,540],[4040,551,4042,555],[4022,553,4022,553]],.63);
 strata([[4430,527,4430,527],[4396,532,4392,526],[4379,536,4372,522],[4356,540,4352,527],[4332,554,4329,540],[4313,577,4301,568],[4291,594,4283,582],[4266,603,4266,603]],.75);
 strata([[4156,466,4156,466],[4193,480,4195,476],[4210,493,4208,477],[4234,469,4223,452],[4251,444,4242,435],[4277,426,4262,415],[4307,420,4301,413],[4330,423,4330,423]],.67);
 strata([[3651,544,3651,544],[3663,562,3664,570],[3692,574,3679,584],[3708,588,3690,600],[3718,598,3696,615],[3727,614,3691,626],[3736,632,3705,644],[3751,655,3733,665],[3772,664,3766,677],[3790,678,3785,686],[3815,693,3815,693]],.92);
 strata([[420,3296,420,3296],[437,3297,427,3301],[448,3306,433,3308],[458,3316,439,3320],[453,3336,430,3331],[452,3347,435,3353],[462,3364,444,3369],[477,3383,464,3384],[503,3405,495,3410],[517,3428,517,3428]]);
 strata([[412,3243,412,3243],[430,3231,427,3225],[450,3219,444,3206],[469,3197,464,3183],[502,3164,496,3157],[522,3158,522,3158]],.7);
 }else if(k===24){
 // Upper lip fades into the contour above the hanging fall. The small pool
 // and the broad, lower channel keep their original shorelines and masks.
 strata([[633,958,633,958],[603,957,602,954],[578,951,577,945],[567,949,565,940],[551,954,556,948],[552,963,565,960],[550,971,570,974],[553,982,567,983],[551,987,561,991],[533,997,537,1002],[503,1008,503,1008]],.88);
 strata([[640,951,640,951],[632,935,627,937],[622,922,616,923],[622,912,614,904],[613,908,609,895],[603,906,601,888],[592,904,592,885],[584,901,588,890],[587,888,577,884],[585,879,570,870],[578,866,565,862],[572,855,558,852],[563,847,555,845],[543,841,537,837],[525,833,525,833]]);
 strata([[164,911,164,911],[143,915,147,920],[145,926,151,932],[128,935,140,944],[124,942,139,957],[118,951,135,967],[112,956,124,971],[116,968,125,978],[95,976,99,984],[73,987,73,987]],.93);
 }else{
 // Cattail lake, the V-shaped notch and its small plunge pool.
 strata([[578,725,578,725],[596,742,600,737],[617,750,622,741],[635,762,640,749],[651,754,650,744],[667,774,675,756],[685,759,688,747],[704,776,707,761],[718,790,724,770],[729,794,731,780],[741,800,746,777],[751,803,758,785],[758,796,773,795],[766,782,778,791],[786,772,799,780],[791,746,805,753],[791,721,806,726],[800,707,809,713],[816,698,818,703],[842,696,842,696]]);
 strata([[699,855,699,855],[712,838,708,833],[728,826,723,815],[740,819,733,811],[747,824,741,810],[757,846,750,845],[776,870,776,870]],.65);
 // The two isolated falls are on separate benches, with a dry slope between.
 strata([[4594,841,4594,841],[4625,827,4618,814],[4647,813,4636,803],[4657,784,4647,778],[4663,758,4647,755],[4674,749,4666,734],[4694,746,4690,732],[4712,743,4707,724],[4724,740,4715,719],[4736,731,4722,710],[4746,724,4731,704],[4761,700,4750,691],[4788,674,4788,674]]);
 strata([[4733,972,4733,972],[4692,924,4703,919],[4685,873,4697,875],[4684,818,4700,823],[4695,794,4709,803],[4713,790,4718,804],[4737,784,4743,811],[4752,776,4763,801],[4772,741,4786,761],[4789,714,4802,723],[4835,687,4835,687]],.94);
 }
 ctx.restore();
 // Within the eastern ice, the shelf must meet *both* banks. Endpoints
 // feather into the scarp beyond the ice boundary.
 if(k===16)strata([[4390,398,4390,398],[4383,414,4375,415],[4382,426,4368,431],[4392,440,4363,452],[4390,450,4369,462],[4398,469,4374,479],[4396,484,4365,488],[4402,499,4373,512],[4398,510,4381,521],[4408,527,4398,532],[4422,540,4422,540]],.92);
 // Local x runs along the lip. Local y follows the exposed face. The
 // iced fans stop short of the opposite shore where the bed is dry.
 const {lip,face}=airfieldFallShape();
 for(const {x,y} of falls){
  const i=plateReview[k].falls.findIndex(v=>v[0]===x&&v[1]===y);
  if(i<0)continue;
  const [,,angle,width,height,hanging,lean]=plateReview[k].falls[i];
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(lean*width/14,height/19);
  // Blend the splintered rock underneath the frozen fringe into the
  // slope. The short ice skirt is a drawing, never an ice/safety mask.
  for(const d of [-1,1]){
   ctx.save();ctx.scale(d,1);
   const shoulder='M9 -11 L12 -14 17 -16 21 -10 19 -6 22 3 19 6 22 11 14 17 10 5Z';
   fill(shoulder,gradient(10,-6,22,0,shadow,slate,dark+'00'));
   line('M12 -12L16 -14 20 -10 M16 -9 L15 -5 19 4',gradient(11,-15,21,0,lite,lite+'86',slate+'00'),1.1);
   line('M14 -10L13 -5 17 6 16 11',gradient(12,-10,18,11,slate,dark,dark+'20'),1.2);
   ctx.restore();
  }
  if(hanging){
   fill('M-16 4 L-21 17 -15 20 -19 25 -14 23 -6 29 1 32 7 28 14 29 13 24 22 21 18 10 9 5Z',
    gradient(0,8,1,31,shadow,dark+'a7',slate+'00'));
   for(let q=0;q<16;q++){
    ctx.save();ctx.translate((random()-.5)*36,16+random()*11);
    const t=.4+random()*.7;ctx.scale(t,t);
    fill('M-4 0L-2 -3 2 -2 4 1 0 3Z',gradient(-2,-3,1,3,lite,slate,dark+'9c'));
    ctx.restore();
   }
   fill('M-16 10L-17 18 -12 23 -6 22 1 26 5 23 10 24 16 19 15 13Z',
     gradient(0,12,0,26,ice,'#b7daddb8',ice+'2a'));
  }
  if(!hanging){
   fill('M-16 -23 Q0 -27 13 -25 L14 -9 -14 -10 Z',gradient(0,-25,0,-12,ice+'00','#639db4',ice));
   fill('M-13 6 Q-21 17 -24 25 L-9 24 2 32 17 24 24 20 11 4Z',gradient(0,7,0,29,'#275e72',ice+'b0',ice+'00'));
  }
  fill(face,gradient(0,-15,0,20,'#9cccd0','#4f9fb6','#20516a','#72b2c1','#b2dadc'));
  line(face,gradient(0,-15,0,20,dark,shadow+'dd',dark+'35'),1.1);
  // Strands of hanging ice, separated by dark notches under the cornice.
  for(let m=-6;m<=6;m++){
   const u=m*1.94+(random()-.5),a=u*.96+random()*1.8-1,b=u*1.16+random()*1.7-1;
   const v=-12+random()*2.2,end=7+random()*9,edge=.5+random()*1.9;
   const band=new Path2D();band.moveTo(u,v);band.quadraticCurveTo(a-1,-1,b,end);
   band.lineTo(b+1,end-3);band.quadraticCurveTo(a+edge,-1,u+edge,v);band.closePath();
   fill(band,m%4?gradient(0,-12,0,18,'#f3ffff','#99d4e5','#5ba8bf','#e3ffff'):'#103d53a4');
   line('M'+u+' '+v+'q-1 6 '+(a-u)+' '+(9+random()*9),'#f1ffffc9',.48+random()*.5);
  }
  // Uneven lobes and fissures avoid repeating the same silhouette.
  if(i===2||i===4){
   fill('M-11 -10 Q-10 -3 -12 2 L-17 12 -12 9 -10 13 -6 6 -8 -2Z',gradient(-11,-9,-14,12,'#dcf8ff','#447e96','#b5dfec'));
   line('M-11 -8Q-12 3 -16 10 M-8 -7 L-10 5',ice,1.3);
  }else{
   fill('M6 -11L11 -11 10 -7 12 -3 8 9 9 5 5 -3Z',gradient(6,-11,11,7,ice,dark+'a6',ice));
   line('M6 -9L7 -1 9 3 11 11',ice,1.3);
  }
  line(lip,shadow+'8c',3.3);line(lip,'#e5ffff',1.8);
  fill('M-14 -13 L-11 -7 -9 -12 -6 -11 -3 -5 -3 -12 3 -12 5 -10 8 -13 9 -7 11 -9 14 -12 6 -15 3 -14 -1 -16 -7 -15 -10 -17Z','#e7f8f3d9');
  for(let j=0;j<30;j++){
   const x=(random()+random()-1)*16,y=10+random()*7;
   line('M'+x+' '+y+'l1.5 -1 1.4 1',j%3?'#efffffe8':'#86d0dcbd',.65+random()*.9);
  }
  ctx.restore();
 }
 ctx.restore();
}

// Local axonometric view, not a game texture. Reuse the same image in the key.
function lakeSpeeder(){
 if(lakeSpeeder.image)return lakeSpeeder.image;
 const c=surface(420,290),g=c.getContext('2d');
 g.scale(2,2);g.strokeStyle='#10222b';g.lineJoin='round';g.lineWidth=3;
 const path=(d,fill,w=3)=>{
  const p=new Path2D(d);g.fillStyle=fill;g.fill(p);
  if(w){g.lineWidth=w;g.stroke(p)}
 };
 const box=(x,y,w,h,fill,b=2)=>{g.fillStyle=fill;g.fillRect(x,y,w,h);if(b){g.lineWidth=b;g.strokeRect(x,y,w,h)}};
 const lamp=(x,y,r,fill)=>{g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=fill;g.fill();g.stroke()};
 const ink='#10222b',brass='#d9993b',cream='#fff0ce',glass='#1a4554',rim='#738e90';
 for(const x of [37,125]){
  lamp(x,127,11,ink);lamp(x,127,6,rim);lamp(x,127,2,ink);
 }
 path('M7 111H159L201 87V104L160 129H7Z','#273b42');
 path('M9 49H158V119H9Z',brass);
 path('M158 49L200 29V96L158 119Z','#ad6326');
 path('M9 49L46 29H201L160 49Z',cream);
 box(10,109,146,8,'#98502b',0);box(10,52,145,3,'#b0672a',0);
 for(const x of [15,39,103,127]){
  box(x,62,20,26,glass);
  path('M'+(x+2)+' 64h12l-12 15z','#a5d6d2',0);
  box(x,92,18,3,'#f8cb66',0);
 }
 box(65,49,32,71,'#a85e24',3);box(69,53,24,64,'#d58e38');box(71,61,19,24,glass);
 box(72,91,7,3,cream,0);box(61,119,40,6,rim);
 for(const x of [59,102])box(x,82,2,30,cream,1);
 path('M45 47V22H120V47Z',brass);
 path('M119 22L151 6V31L119 47Z','#a96530');
 for(const x of [50,73,96])box(x,26,18,15,glass);
 path('M125 25L145 15V28L125 39Z',glass,2);
 path('M39 22L73 4H158L122 22Z',cream);
 path('M163 54L177 47V68L163 76ZM181 45L195 38V59L181 66Z',glass,2);
 path('M171 85L189 75V94L171 104Z',ink,2);
 for(const y of [86,91,96])path('M173 '+y+'l14-8v2l-14 8z',rim,0);
 lamp(178,75,5,cream);
 path('M8 48H155L196 28L193 34L156 53L121 51L108 54L75 51L56 54L25 51L10 53Z',cream,0);
 return lakeSpeeder.image=c;
}

