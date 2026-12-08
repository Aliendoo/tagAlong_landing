import CoreGraphics

/// TagAlong layout defaults in logical iOS points. Safe-area insets are system values.
enum TagAlongSpacing {
    static let xxs: CGFloat = 4
    static let xs: CGFloat = 8
    static let sm: CGFloat = 12
    static let md: CGFloat = 16
    static let lg: CGFloat = 20
    static let xl: CGFloat = 24
    static let xxl: CGFloat = 32
    static let xxxl: CGFloat = 48

    static let inline = xs
    static let controlGroup = sm
    static let cardInset = md
    static let roomyCardInset = lg
    static let screenInset = lg
    static let fieldGroup = xl
    static let section = xxl
    static let headingToContent = md
    static let actionTrayInset = sm
}
