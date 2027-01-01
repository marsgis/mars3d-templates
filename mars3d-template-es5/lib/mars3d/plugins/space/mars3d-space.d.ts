/**
 * mars3d-space 插件类型声明
 *
 * 图元类型来自主包 graphic 命名空间；Tle 由本插件自声明；运行时代码由本插件导出。
 */
import { graphic, LngLatPoint } from "mars3d"
import type * as Cesium from "mars3d-cesium"

export const SatelliteSensor: typeof graphic.SatelliteSensor
export type SatelliteSensor = graphic.SatelliteSensor
export const Satellite: typeof graphic.Satellite
export type Satellite = graphic.Satellite
export declare class SatelliteGroup {
    constructor(options: {
        layer?: any;
        map?: any;
        options?: any;
        tleList?: any[];
    });
    /** 卫星所在图层 */
    readonly layer: any;
    /** 已管理的卫星数量 */
    readonly length: number;
    /** 全部卫星对象 */
    readonly satellites: any[];
    /** 添加一颗卫星 */
    add(item: any): any;
    /** 批量添加卫星 */
    addAll(list: any[]): any[];
    /** 按 key 获取卫星 */
    get(key: string | number): any;
    /** 遍历全部卫星 */
    each(callback: (satellite: any, key: string) => void, context?: any): void;
    /** 移除一颗卫星 */
    remove(key: any, destroy?: boolean): boolean;
    /** 清空管理的卫星 */
    clear(destroy?: boolean): number;
    /** 热更新某颗卫星的 TLE */
    setTle(key: any, tle1: string, tle2?: string): boolean;
    /** 批量设置卫星参数 */
    setOptions(options: object): SatelliteGroup;
    /** 批量显示/隐藏卫星 */
    setShow(show: boolean): SatelliteGroup;
    /** 批量显示/隐藏视锥体 */
    setConeShow(show: boolean): SatelliteGroup;
    /** 批量显示/隐藏星下点轨迹 */
    setGroundTrackShow(show: boolean): SatelliteGroup;
    /** 定位到某颗卫星 */
    flyTo(key: any, options?: object): Promise<boolean>;
    /** 销毁集合 */
    destroy(): void;
}

export declare class Tle {
    constructor(tle1: string, tle2: string, name?: string);
    /** TLE 解析结果（含 valid / errors 及全部字段） */
    readonly elements: {
        tle1: string;
        tle2: string;
        valid: boolean;
        errors: string[];
        norad: number;
        classification: string;
        cospar: string;
        intDesignatorYear: number;
        intDesignatorLaunchNumber: number;
        intDesignatorPieceOfLaunch: string;
        epochYear: number;
        epochFullYear: number;
        epochDay: number;
        epochTime: number;
        firstTimeDerivative: number;
        secondTimeDerivative: number;
        bstarDrag: number;
        orbitModel: number;
        tleSetNumber: number;
        checksum1: number;
        inclination: number;
        rightAscension: number;
        eccentricity: number;
        perigee: number;
        meanAnomaly: number;
        meanMotion: number;
        periodMinutes: number;
        periodSeconds: number;
        revNumberAtEpoch: number;
        checksum2: number;
    };
    /** TLE 是否通过校验（行号、行长度、校验和、字段范围） */
    readonly valid: boolean;
    /** 校验失败原因 */
    readonly errors: string[];
    /** COSPAR国际代号,国际空间研究委员会制定. */
    readonly cospar: string;
    /** NORAD 空间目录号,北美空防司令部制定。 */
    readonly norad: number;
    /** 卫星类别（U 不保密、C 保密、S 保密） */
    readonly classification: string;
    /** 发射年份（两位数字），COSPAR 的一部分 */
    readonly intDesignatorYear: number;
    /** 当年的发射顺序编号，COSPAR 的一部分 */
    readonly intDesignatorLaunchNumber: number;
    /** 发射卫星个数/批次，COSPAR 的一部分 */
    readonly intDesignatorPieceOfLaunch: string;
    /** TLE 历元年份（两位数字） */
    readonly epochYear: number;
    /** TLE 历元年份（四位） */
    readonly epochFullYear: number;
    /** TLE 历元：一年中的第几日（含小数） */
    readonly epochDay: number;
    /** TLE 历元的毫秒时间戳（UTC） */
    readonly epochTime: number;
    /** TLE 距今的天数 */
    readonly ageDays: number;
    /** 平均运动的一阶时间导数（/day²） */
    readonly firstTimeDerivative: number;
    /** 平均运动的二阶时间导数（/day³） */
    readonly secondTimeDerivative: number;
    /** BSTAR 阻力系数 */
    readonly bstarDrag: number;
    /** 轨道模型标识（公开 TLE 为 0） */
    readonly orbitModel: number;
    /** 星历编号 */
    readonly tleSetNumber: number;
    /** 第一行校验和 */
    readonly checksum1: number;
    /** 轨道倾角（度） */
    readonly inclination: number;
    /** 升交点赤经（度） */
    readonly rightAscension: number;
    /** 轨道偏心率 */
    readonly eccentricity: number;
    /** 近地点角距（度） */
    readonly perigee: number;
    /** 平近点角（度） */
    readonly meanAnomaly: number;
    /** 每天绕地球公转圈数 */
    readonly meanMotion: number;
    /** 卫星运行周期（分钟，浮点） */
    readonly period: number;
    /** 发射以来飞行的圈数 */
    readonly revNumberAtEpoch: number;
    /** 第二行校验和 */
    readonly checksum2: number;
    /**
     * 获取卫星在指定时刻的坐标
     * @param time - 指定时间，Number 为毫秒时间戳
     * @param [isFixed] - 是否返回 Cesium.ReferenceFrame.FIXED 地固系坐标
     * @param [result] - 复用的结果对象
     */
    getPosition(time: Date | Cesium.JulianDate | number, isFixed?: boolean, result?: Cesium.Cartesian3): Cesium.Cartesian3 | undefined;
    /** 获取卫星指定时刻的 ECI 惯性坐标（米） */
    getEciPosition(time: Date | Cesium.JulianDate | number, result?: Cesium.Cartesian3): Cesium.Cartesian3 | undefined;
    /** 获取卫星指定时刻的 ECEF 地固坐标（米） */
    getEcfPosition(time: Date | Cesium.JulianDate | number, result?: Cesium.Cartesian3): Cesium.Cartesian3 | undefined;
    /** 获取卫星指定时刻的 ECEF 地固坐标（米），GMST 由调用方预先算好，批量刷新时避免重复计算 */
    getEcfPositionByGmst(time: Date | Cesium.JulianDate | number, gmst: number, result?: Cesium.Cartesian3): Cesium.Cartesian3 | undefined;
    /** 获取卫星指定时刻的经纬度位置 */
    getPoint(time: Date | Cesium.JulianDate | number, isFixed?: boolean, result?: LngLatPoint): LngLatPoint | undefined;
    /** 获取地面观测点对卫星的方位角、仰角和距离 */
    getLookAngles(point: LngLatPoint | { lng: number; lat: number; alt?: number }, datetime: Date | Cesium.JulianDate | number, result?: Tle.LookAngles): Tle.LookAngles | undefined;
    /** 获取一个轨道周期内的星下点轨迹 */
    getGroundTrack(options?: {
        startTime?: Date | Cesium.JulianDate | number;
        endTime?: Date | Cesium.JulianDate | number;
        stepSeconds?: number;
        height?: number;
    }): LngLatPoint[];
    /** 计算卫星相对地面观测点的可见窗口（过境） */
    getVisibilityWindows(options: {
        point: LngLatPoint | { lng: number; lat: number; alt?: number };
        startTime?: Date | Cesium.JulianDate | number;
        endTime?: Date | Cesium.JulianDate | number;
        minElevation?: number;
        stepSeconds?: number;
    }): Tle.VisibilityWindow[];
    /** 计算下一次可见窗口 */
    getNextPass(options: {
        point: LngLatPoint | { lng: number; lat: number; alt?: number };
        startTime?: Date | Cesium.JulianDate | number;
        endTime?: Date | Cesium.JulianDate | number;
        minElevation?: number;
        stepSeconds?: number;
    }): Tle.VisibilityWindow | undefined;
    /** 获取（并缓存）卫星的 satrec 对象 */
    static getSatrec(tle1: string, tle2: string): any;
    /** 计算卫星指定时刻的经纬度位置 */
    static getPoint(tle1: string, tle2: string, datetime: Date | Cesium.JulianDate | number, isFixed?: boolean): LngLatPoint | undefined;
    /** 获取卫星指定时刻的 ECEF 地固坐标 */
    static getEcfPosition(tle1: string, tle2: string, datetime: Date | Cesium.JulianDate | number): Cesium.Cartesian3 | undefined;
    /** 获取卫星指定时刻的 ECI 惯性坐标 */
    static getEciPosition(tle1: string, tle2: string, datetime: Date | Cesium.JulianDate | number): Cesium.Cartesian3 | undefined;
    /** 获取格林尼治恒星时（弧度），Number 为毫秒时间戳 */
    static gstime(datetime: Date | Cesium.JulianDate | number): number;
    /** ECI 坐标转经纬度 */
    static eciToGeodetic(positionEci: Cesium.Cartesian3, datetime: Date | Cesium.JulianDate | number): LngLatPoint;
    /** ECI 坐标转经纬度（直接传入 GMST 弧度） */
    static eciToGeodeticByGmst(positionEci: Cesium.Cartesian3, gmst: number): LngLatPoint;
    /** ECI 坐标转 ECEF 坐标 */
    static eciToEcf(positionEci: Cesium.Cartesian3, datetime: Date | Cesium.JulianDate | number, positionEcf?: Cesium.Cartesian3): Cesium.Cartesian3;
    /** ECI 坐标转 ECEF 坐标（直接传入 GMST 弧度） */
    static eciToEcfByGmst(positionEci: Cesium.Cartesian3, gmst: number, positionEcf?: Cesium.Cartesian3): Cesium.Cartesian3;
    /** ECEF 坐标转 ECI 坐标 */
    static ecfToEci(positionEcf: Cesium.Cartesian3, datetime: Date | Cesium.JulianDate | number, positionEci?: Cesium.Cartesian3): Cesium.Cartesian3;
    /** ECEF 坐标转 ECI 坐标（直接传入 GMST 弧度） */
    static ecfToEciByGmst(positionEcf: Cesium.Cartesian3, gmst: number, positionEci?: Cesium.Cartesian3): Cesium.Cartesian3;
    /** 两行轨道根数转卫星六根数（平均根数；字段不可用时返回 undefined） */
    static tle2coe(tle1: string, tle2: string): Tle.Coe | undefined;
    /** 卫星六根数转两行轨道根数（69 列，含校验和） */
    static coe2tle(coe: Tle.CoeInput, options?: Tle.CoeOptions): Tle.TleLines;
    /** 清空 satrec、矩阵与警告缓存 */
    static clearCaches(): void;
}

export declare namespace Tle {
    /** 地面观测点看卫星的观测角度 */
    type LookAngles = {
        position: Cesium.Cartesian3;
        range: number;
        azimuth: number;
        elevation: number;
    };
    /** 卫星可见窗口（过境） */
    type VisibilityWindow = {
        start: Date;
        end: Date;
        duration: number;
        maxElevation: number;
        maxElevationTime: Date;
    };
    /** 卫星经典开普勒轨道根数（平均根数）：半长轴 km、角度度、历元毫秒时间戳 */
    type Coe = {
        epoch: number;
        semiMajorAxis: number;
        eccentricity: number;
        inclination: number;
        rightAscension: number;
        perigee: number;
        meanAnomaly: number;
        trueAnomaly: number;
    };
    /** 生成 TLE 用的六根数入参：平近点角与真近点角二选一，同时给出时以平近点角为准 */
    type CoeInput = {
        epoch?: Date | Cesium.JulianDate | number;
        semiMajorAxis: number;
        eccentricity: number;
        inclination: number;
        rightAscension: number;
        perigee: number;
        meanAnomaly?: number;
        trueAnomaly?: number;
    };
    /** 生成 TLE 时第 1 行的附属字段，省略时取默认值（编目号 99999、密级 U、其余 0） */
    type CoeOptions = {
        /** NORAD 编目号，支持 Alpha-5，如 "A0000" */
        norad?: number | string;
        /** 密级，单个大写字母 */
        classification?: string;
        /** 国际代号，形如 "2013-018A" */
        cospar?: string;
        /** 平均运动一阶导数 */
        firstTimeDerivative?: number;
        /** 平均运动二阶导数 */
        secondTimeDerivative?: number;
        /** BSTAR 阻力系数 */
        bstarDrag?: number;
        /** 星历编号 */
        tleSetNumber?: number;
        /** 历元圈数 */
        revNumberAtEpoch?: number;
    };
    /** 两行轨道根数文本 */
    type TleLines = {
        tle1: string;
        tle2: string;
    };
}

export declare namespace SpaceUtil {
    /** 计算几何体顶点法线（原地修改并返回 geometry） */
    function computeVertexNormals(geometry: Cesium.Geometry): Cesium.Geometry;
}
